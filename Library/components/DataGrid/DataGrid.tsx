"use client";

import type { PointerEvent, ReactNode, Ref } from "react";
import {
  Fragment,
  forwardRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { faChevronDown, faChevronRight, faFilter } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { TableDensity } from "@/components/fields/types";
import "@/lib/fontawesome";
import {
  buildFlatDisplayRows,
  buildGroupedDisplayRows,
  buildTreeDisplayRows,
  collectTreeIds,
  getRowCellText,
  type DataGridDisplayRow,
  type DataGridLayout,
} from "./dataGridLayout";
import { buildPivotGrid, type DataGridPivotConfig } from "./dataGridPivot";
import {
  DATA_GRID_DEFAULT_COLUMN_WIDTH,
  DATA_GRID_ROW_HEADER_COLUMN_WIDTH,
  fitDataGridColumnWidths,
  readDataGridState,
  resolveDataGridStateKey,
  resolveDataGridStorage,
  writeDataGridState,
  type DataGridColumnWidths,
  type DataGridSaveState,
} from "./dataGridState";
import { useOpusI18n } from "@/components/OpusI18n";
import styles from "./DataGrid.module.css";

export type DataGridColumn = {
  align?: "left" | "right" | "center";
  filterable?: boolean;
  key: string;
  label: string;
  resizable?: boolean;
  sortable?: boolean;
};

export type DataGridRowHeaderColumn = {
  /** Column key whose cells become the sticky row-header cell. */
  key: string;
  /** Header label used when the key is not one of `columns`. */
  label?: string;
  filterable?: boolean;
  resizable?: boolean;
  sortable?: boolean;
};

export type DataGridRow = {
  children?: DataGridRow[];
  id: string;
  label?: string;
  values: Record<string, ReactNode>;
};

export type DataGridColumnVisibility = Record<string, boolean>;

export type DataGridView = {
  /** Column keys that should be hidden when this view is selected. */
  hiddenColumnKeys?: string[];
  id: string;
  label: string;
};

export type { DataGridLayout, DataGridPivotConfig };
export type {
  DataGridColumnWidths,
  DataGridSaveState,
  DataGridSaveStateOptions,
  DataGridSavedState,
} from "./dataGridState";

type DataGridProps = {
  activeViewId?: string;
  bordered?: boolean;
  caption?: string;
  /** Shows the Columns button above the grid. */
  columnManager?: boolean;
  columnVisibility?: DataGridColumnVisibility;
  columns: DataGridColumn[];
  defaultActiveViewId?: string;
  defaultColumnVisibility?: DataGridColumnVisibility;
  defaultExpandedIds?: string[];
  density?: TableDensity;
  detailExpandedIds?: string[];
  getDetailContent?: (row: DataGridRow) => ReactNode;
  groupBy?: string;
  hasMore?: boolean;
  layout?: DataGridLayout;
  loadingMore?: boolean;
  onActiveViewChange?: (viewId: string) => void;
  onColumnVisibilityChange?: (visibility: DataGridColumnVisibility) => void;
  /** Fired when a user resize commits new column widths. */
  onColumnWidthsChange?: (widths: DataGridColumnWidths) => void;
  onExpandedChange?: (ids: string[]) => void;
  onLoadMore?: () => void;
  pivot?: DataGridPivotConfig;
  /**
   * Promotes one column key to the sticky row-header cell. The grid stays
   * column agnostic: it never adds a column of its own, and without this prop
   * it renders exactly the `columns` it is given.
   */
  rowHeader?: DataGridRowHeaderColumn;
  rowHeight?: number;
  rows: DataGridRow[];
  /**
   * Persists and restores user-resized column widths, per grid. `true` derives
   * a key from the grid's shape; pass a string or `{ key, storage }` for an
   * explicit slot.
   */
  saveState?: DataGridSaveState;
  stickyFirstColumn?: boolean;
  stickyHeader?: boolean;
  striped?: boolean;
  /** Saved column presets rendered in the grid toolbar. */
  views?: DataGridView[];
  viewportHeight?: number;
  virtualized?: boolean;
};

type ResizeState = {
  key: string;
  latest?: number;
  startWidth: number;
  startX: number;
};

type SortState = {
  direction: "ascending" | "descending";
  key: string;
};

type OpenMenuState = {
  align: "left" | "right";
  key: string;
  label: string;
  menuId: string;
};

type MenuAnchor = {
  align: "left" | "right";
  button: HTMLButtonElement;
};

const MENU_WIDTH = 260;
const MENU_GAP = 8;
const MENU_EDGE = 8;
const MENU_MIN_HEIGHT = 120;
const MENU_PREFERRED_HEIGHT = 277;
const MENU_CLEAR_FILTER_RESERVE = 37;
const MENU_BUTTON_WIDTH = 22;
const HEADER_CONTROL_GAP = 6;
const SORT_INDICATOR_WIDTH = 8;
const SORT_LABEL_GAP = 8;
const RESIZE_HANDLE_WIDTH = 14;
const DEFAULT_VIEWPORT = 360;
const OVERSCAN = 6;

function resolveColumnFeatures(
  column: { filterable?: boolean; resizable?: boolean; sortable?: boolean } | undefined,
) {
  return {
    filterable: column?.filterable === true,
    resizable: column?.resizable === true,
    sortable: column?.sortable === true,
  };
}

function getMinColumnWidth(sortable: boolean, hasMenu: boolean, density: TableDensity) {
  const paddingInline = density === "comfortable" ? 28 : 20;
  let width = paddingInline + 1;

  if (hasMenu) {
    width += MENU_BUTTON_WIDTH + HEADER_CONTROL_GAP;
  }

  if (sortable) {
    width += SORT_INDICATOR_WIDTH + SORT_LABEL_GAP;
  }

  return width;
}

function getRowHeaderContent(row: DataGridRow, key: string | undefined): ReactNode {
  return key === undefined ? null : row.values[key] ?? row.label;
}

function getRowHeaderText(row: DataGridRow, key: string | undefined): string {
  return (key === undefined ? "" : getRowCellText(row, key)) || row.label || row.id;
}

function isNumericValue(value: string) {
  return /^-?\d+(?:\.\d+)?$/.test(value);
}

function compareValues(a: string, b: string) {
  const aTrim = a.trim();
  const bTrim = b.trim();

  if (aTrim && bTrim && isNumericValue(aTrim) && isNumericValue(bTrim)) {
    return Number(aTrim) - Number(bTrim);
  }

  return aTrim.localeCompare(bTrim, undefined, { numeric: true, sensitivity: "base" });
}

function defaultRowHeight(density: TableDensity) {
  return density === "comfortable" ? 44 : 36;
}

export function DataGrid({
  activeViewId,
  bordered = true,
  caption,
  columnManager = false,
  columnVisibility,
  columns,
  defaultActiveViewId,
  defaultColumnVisibility,
  defaultExpandedIds,
  density = "compact",
  detailExpandedIds,
  getDetailContent,
  groupBy = "group",
  hasMore = false,
  layout = "flat",
  loadingMore = false,
  onActiveViewChange,
  onColumnVisibilityChange,
  onColumnWidthsChange,
  onExpandedChange,
  onLoadMore,
  pivot,
  rowHeader,
  rowHeight,
  rows,
  saveState,
  stickyFirstColumn = true,
  stickyHeader = true,
  striped = true,
  views,
  viewportHeight = DEFAULT_VIEWPORT,
  virtualized = false,
}: DataGridProps) {
  const { t } = useOpusI18n();
  const saveStateKey = useMemo(
    () =>
      resolveDataGridStateKey(
        saveState,
        `${caption ?? ""}|${layout}|${columns.map((column) => column.key).join(",")}`,
      ),
    [caption, columns, layout, saveState],
  );
  const saveStateStorage = useMemo(() => resolveDataGridStorage(saveState), [saveState]);
  const [columnWidths, setColumnWidths] = useState<DataGridColumnWidths>(
    () => readDataGridState(saveStateStorage, saveStateKey)?.widths ?? {},
  );
  const [availableWidth, setAvailableWidth] = useState(0);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [openMenu, setOpenMenu] = useState<OpenMenuState | null>(null);
  const [resizing, setResizing] = useState<ResizeState | null>(null);
  const [sort, setSort] = useState<SortState | null>(null);
  const [collapsedGroupIds, setCollapsedGroupIds] = useState<Set<string>>(() => new Set());
  const [treeExpandedIds, setTreeExpandedIds] = useState<Set<string>>(
    () => new Set(defaultExpandedIds ?? []),
  );
  const [uncontrolledDetailIds, setUncontrolledDetailIds] = useState<Set<string>>(() => new Set());
  const [scrollTop, setScrollTop] = useState(0);
  const [columnMenuOpen, setColumnMenuOpen] = useState(false);
  const [internalColumnVisibility, setInternalColumnVisibility] = useState<DataGridColumnVisibility>(() => {
    if (defaultColumnVisibility) {
      return defaultColumnVisibility;
    }

    const initialView = views?.find((view) => view.id === defaultActiveViewId);
    return initialView
      ? Object.fromEntries((initialView.hiddenColumnKeys ?? []).map((key) => [key, false]))
      : {};
  });
  const [internalActiveViewId, setInternalActiveViewId] = useState(defaultActiveViewId ?? "");
  const columnManagerRef = useRef<HTMLDivElement | null>(null);
  const appliedViewRef = useRef<string | null>(null);
  const menuAnchorRef = useRef<MenuAnchor | null>(null);
  const menuHostRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLSpanElement | null>(null);
  const menuFrameRef = useRef<number | null>(null);
  const resizeDragRef = useRef<ResizeState | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const columnWidthsRef = useRef<DataGridColumnWidths>(columnWidths);

  useEffect(() => {
    columnWidthsRef.current = columnWidths;
  }, [columnWidths]);

  const resolvedRowHeight = rowHeight ?? defaultRowHeight(density);
  const detailIds = detailExpandedIds ? new Set(detailExpandedIds) : uncontrolledDetailIds;
  const masterDetail = Boolean(getDetailContent) && layout !== "pivot";

  const pivotResult = useMemo(() => {
    if (layout !== "pivot") {
      return null;
    }
    return buildPivotGrid(rows, pivot ?? { rows: ["group"], columns: ["a11y"], values: ["q1", "q2"] });
  }, [layout, pivot, rows]);

  const activeColumns = pivotResult?.columns ?? columns;
  const activeRows = pivotResult?.rows ?? rows;

  // Exactly the caller's columns: the grid declares nothing of its own.
  const rowHeaderKey = rowHeader?.key;
  const hasRowHeader = rowHeaderKey !== undefined;
  const rowHeaderInColumns =
    rowHeaderKey !== undefined && activeColumns.some((column) => column.key === rowHeaderKey);
  const leadingRowHeader = hasRowHeader && !rowHeaderInColumns;
  const gridColumns = activeColumns;
  const dataColumns = useMemo(
    () => gridColumns.filter((column) => column.key !== rowHeaderKey),
    [gridColumns, rowHeaderKey],
  );
  const resolvedColumnVisibility = columnVisibility ?? internalColumnVisibility;
  const visibleGridColumns = useMemo(
    () =>
      gridColumns.filter(
        (column) => column.key === rowHeaderKey || resolvedColumnVisibility[column.key] !== false,
      ),
    [gridColumns, resolvedColumnVisibility, rowHeaderKey],
  );
  const visibleDataColumns = useMemo(
    () => visibleGridColumns.filter((column) => column.key !== rowHeaderKey),
    [visibleGridColumns, rowHeaderKey],
  );
  const selectedViewId = activeViewId ?? internalActiveViewId;
  const showToolbar = columnManager || Boolean(views?.length);
  const columnFeatures = useMemo(() => {
    const features: Record<string, { filterable: boolean; resizable: boolean; sortable: boolean }> = {};

    for (const column of gridColumns) {
      const config =
        column.key === rowHeaderKey && rowHeader
          ? {
              filterable: rowHeader.filterable ?? column.filterable,
              resizable: rowHeader.resizable ?? column.resizable,
              sortable: rowHeader.sortable ?? column.sortable,
            }
          : column;
      features[column.key] = resolveColumnFeatures(config);
    }

    return features;
  }, [gridColumns, rowHeader, rowHeaderKey]);

  const columnWidthDefaults = useMemo(() => {
    const defaults: Record<string, number> = {};

    for (const column of visibleGridColumns) {
      defaults[column.key] = column.key === rowHeaderKey
        ? DATA_GRID_ROW_HEADER_COLUMN_WIDTH
        : DATA_GRID_DEFAULT_COLUMN_WIDTH;
    }

    return defaults;
  }, [rowHeaderKey, visibleGridColumns]);

  const columnMinWidths = useMemo(() => {
    const mins: Record<string, number> = {};

    for (const column of visibleGridColumns) {
      const features = columnFeatures[column.key];
      mins[column.key] = getMinColumnWidth(
        features.sortable,
        features.sortable || features.filterable,
        density,
      );
    }

    return mins;
  }, [columnFeatures, density, visibleGridColumns]);

  const renderedColumnWidths = useMemo(() => {
    // While a column is being dragged the pointer wins, so the handle tracks
    // the cursor exactly; the fit runs again when the drag is released.
    if (resizing) {
      return columnWidths;
    }

    const fitted = fitDataGridColumnWidths({
      available: availableWidth,
      columns: visibleGridColumns.map((column) => column.key),
      defaultWidths: columnWidthDefaults,
      minWidths: columnMinWidths,
      widths: columnWidths,
    });

    return Object.keys(fitted).length ? fitted : columnWidths;
  }, [
    availableWidth,
    columnMinWidths,
    columnWidthDefaults,
    columnWidths,
    resizing,
    visibleGridColumns,
  ]);

  useLayoutEffect(() => {
    if (!saveStateKey) {
      return;
    }

    const wrap = wrapRef.current;

    if (!wrap) {
      return;
    }

    const commitWidth = (width: number) => {
      if (!Number.isFinite(width) || width <= 0) {
        // A hidden or unmeasured grid reports 0; keep the last known width so
        // columns are not collapsed to their minimums.
        return;
      }

      const next = Math.round(width);
      setAvailableWidth((current) => (current === next ? current : next));
    };

    // Layout width, not the painted rect: a scaled or transformed preview would
    // otherwise report a different width than the observer later does.
    commitWidth(wrap.clientWidth);

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];

      if (entry) {
        commitWidth(entry.contentRect.width);
      }
    });

    observer.observe(wrap);
    return () => observer.disconnect();
  }, [saveStateKey]);

  const commitColumnWidths = useCallback(
    (next: DataGridColumnWidths) => {
      columnWidthsRef.current = next;
      onColumnWidthsChange?.(next);

      if (saveStateKey) {
        writeDataGridState(saveStateStorage, saveStateKey, next);
      }
    },
    [onColumnWidthsChange, saveStateKey, saveStateStorage],
  );

  const filterSortRows = useCallback(
    (source: DataGridRow[]) => {
      return source
        .filter((row) =>
          visibleGridColumns.every((column) => {
            const features = columnFeatures[column.key];

            if (!features?.filterable) {
              return true;
            }

            const filter = filters[column.key]?.trim().toLowerCase();

            if (!filter) {
              return true;
            }

            const value = getRowCellText(row, column.key);
            return value.toLowerCase().includes(filter);
          }),
        )
        .sort((a, b) => {
          if (!sort || !columnFeatures[sort.key]?.sortable) {
            return 0;
          }

          const aValue = getRowCellText(a, sort.key);
          const bValue = getRowCellText(b, sort.key);
          const result = compareValues(aValue, bValue);

          return sort.direction === "ascending" ? result : -result;
        });
    },
    [columnFeatures, filters, sort, visibleGridColumns],
  );

  useEffect(() => {
    if (layout === "tree" && defaultExpandedIds === undefined && treeExpandedIds.size === 0) {
      setTreeExpandedIds(new Set(collectTreeIds(activeRows).slice(0, 4)));
    }
  }, [activeRows, defaultExpandedIds, layout, treeExpandedIds.size]);

  const displayRows = useMemo(() => {
    if (layout === "tree") {
      return buildTreeDisplayRows(filterSortRows(activeRows), treeExpandedIds);
    }

    const flat = filterSortRows(activeRows);

    if (layout === "grouped") {
      return buildGroupedDisplayRows(flat, groupBy, collapsedGroupIds);
    }

    return buildFlatDisplayRows(flat);
  }, [activeRows, collapsedGroupIds, filterSortRows, groupBy, layout, treeExpandedIds]);

  const openMenuFeatures = openMenu ? columnFeatures[openMenu.key] : undefined;

  const setExpandedIds = useCallback(
    (next: Set<string>) => {
      setTreeExpandedIds(next);
      onExpandedChange?.(Array.from(next));
    },
    [onExpandedChange],
  );

  const toggleTreeExpand = (id: string) => {
    const next = new Set(treeExpandedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setExpandedIds(next);
  };

  const toggleGroup = (id: string) => {
    setCollapsedGroupIds((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleDetail = (id: string) => {
    if (detailExpandedIds) {
      return;
    }

    setUncontrolledDetailIds((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const resetWrapMinHeight = useCallback(() => {
    if (wrapRef.current) {
      wrapRef.current.style.minHeight = "";
    }
  }, []);

  const closeHeaderMenu = useCallback(() => {
    menuAnchorRef.current = null;
    resetWrapMinHeight();
    setOpenMenu(null);
  }, [resetWrapMinHeight]);

  const activeMenuFilter = openMenu ? filters[openMenu.key] ?? "" : "";

  const applyMenuPosition = useCallback(() => {
    const anchor = menuAnchorRef.current;
    const menu = menuRef.current;
    const host = menuHostRef.current;
    const wrap = wrapRef.current;

    if (!anchor || !menu || !host) {
      return;
    }

    const buttonRect = anchor.button.getBoundingClientRect();
    const hostRect = host.getBoundingClientRect();
    const menuWidth = Math.min(MENU_WIDTH, hostRect.width - MENU_EDGE * 2);
    const buttonVisible =
      buttonRect.bottom > hostRect.top
      && buttonRect.top < hostRect.bottom
      && buttonRect.right > hostRect.left
      && buttonRect.left < hostRect.right;

    if (!buttonVisible) {
      closeHeaderMenu();
      return;
    }

    let left = anchor.align === "left"
      ? buttonRect.left - hostRect.left
      : buttonRect.right - hostRect.left - menuWidth;
    left = Math.min(Math.max(left, MENU_EDGE), hostRect.width - menuWidth - MENU_EDGE);

    const belowTop = buttonRect.bottom - hostRect.top + MENU_GAP;
    menu.style.maxHeight = "none";
    let menuNaturalHeight = menu.offsetHeight;

    if (openMenuFeatures?.filterable && !activeMenuFilter.trim()) {
      menuNaturalHeight += MENU_CLEAR_FILTER_RESERVE;
    }

    menuNaturalHeight = Math.max(menuNaturalHeight, MENU_MIN_HEIGHT, MENU_PREFERRED_HEIGHT);
    menu.style.maxHeight = "";

    if (wrap) {
      wrap.style.minHeight = `${Math.ceil(belowTop + menuNaturalHeight + MENU_EDGE)}px`;
    }

    const expandedHostRect = host.getBoundingClientRect();
    const spaceBelow = expandedHostRect.height - belowTop - MENU_EDGE;
    const spaceAbove = buttonRect.top - expandedHostRect.top - MENU_GAP - MENU_EDGE;
    const openBelow = spaceBelow >= MENU_MIN_HEIGHT || spaceBelow >= spaceAbove;
    const top = openBelow
      ? belowTop
      : Math.max(MENU_EDGE, buttonRect.top - expandedHostRect.top - MENU_GAP);
    const maxHeight = openBelow
      ? Math.min(menuNaturalHeight, Math.max(MENU_MIN_HEIGHT, spaceBelow))
      : Math.min(menuNaturalHeight, Math.max(MENU_MIN_HEIGHT, spaceAbove));

    menu.style.width = `${menuWidth}px`;
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
    menu.style.maxHeight = `${maxHeight}px`;
    menu.style.transform = openBelow ? "" : "translateY(-100%)";
  }, [activeMenuFilter, closeHeaderMenu, openMenuFeatures?.filterable]);

  const scheduleMenuPosition = useCallback(() => {
    if (menuFrameRef.current !== null) {
      return;
    }

    menuFrameRef.current = window.requestAnimationFrame(() => {
      menuFrameRef.current = null;
      applyMenuPosition();
    });
  }, [applyMenuPosition]);

  useLayoutEffect(() => {
    if (!openMenu) {
      resetWrapMinHeight();
      return;
    }

    applyMenuPosition();

    const wrap = wrapRef.current;
    const menu = menuRef.current;
    wrap?.addEventListener("scroll", scheduleMenuPosition, { passive: true });
    window.addEventListener("resize", scheduleMenuPosition, { passive: true });

    const onDocumentKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      const trigger = menuAnchorRef.current?.button;
      closeHeaderMenu();
      trigger?.focus();
    };

    document.addEventListener("keydown", onDocumentKeyDown, true);

    const resizeObserver = menu
      ? new ResizeObserver(() => {
          scheduleMenuPosition();
        })
      : null;

    if (menu && resizeObserver) {
      resizeObserver.observe(menu);
    }

    const anchorButton = menuAnchorRef.current?.button;
    const headerCell = anchorButton?.closest("th");
    const headerResizeObserver = headerCell
      ? new ResizeObserver(() => {
          scheduleMenuPosition();
        })
      : null;

    if (headerCell && headerResizeObserver) {
      headerResizeObserver.observe(headerCell);
    }

    const focusTarget = menu?.querySelector("input");

    if (focusTarget instanceof HTMLInputElement) {
      focusTarget.focus();
    } else {
      menu?.focus();
    }

    return () => {
      wrap?.removeEventListener("scroll", scheduleMenuPosition);
      window.removeEventListener("resize", scheduleMenuPosition);
      document.removeEventListener("keydown", onDocumentKeyDown, true);
      resizeObserver?.disconnect();
      headerResizeObserver?.disconnect();
      resetWrapMinHeight();

      if (menuFrameRef.current !== null) {
        window.cancelAnimationFrame(menuFrameRef.current);
        menuFrameRef.current = null;
      }
    };
  }, [activeMenuFilter, applyMenuPosition, closeHeaderMenu, openMenu, resetWrapMinHeight, scheduleMenuPosition]);

  useLayoutEffect(() => {
    if (!openMenu) {
      return;
    }

    scheduleMenuPosition();
  }, [openMenu, renderedColumnWidths, scheduleMenuPosition]);

  useEffect(() => {
    if (!onLoadMore || !hasMore) {
      return;
    }

    const root = wrapRef.current;
    const target = sentinelRef.current;

    if (!root || !target) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !loadingMore) {
          onLoadMore();
        }
      },
      { root, rootMargin: "120px" },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [displayRows.length, hasMore, loadingMore, onLoadMore]);

  useEffect(() => {
    if (!columnMenuOpen) {
      return;
    }

    const handlePointerDown = (event: globalThis.PointerEvent) => {
      if (!columnManagerRef.current?.contains(event.target as Node)) {
        setColumnMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setColumnMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [columnMenuOpen]);

  const toggleSort = (key: string) => {
    if (!columnFeatures[key]?.sortable) {
      return;
    }

    setSort((current) => {
      if (current?.key !== key) {
        return { key, direction: "ascending" };
      }

      if (current.direction === "ascending") {
        return { key, direction: "descending" };
      }

      return null;
    });
  };

  const setSortDirection = (key: string, direction: SortState["direction"] | null) => {
    setSort(direction ? { key, direction } : null);
    closeHeaderMenu();
  };

  const openHeaderMenu = ({
    align,
    button,
    key,
    label,
  }: {
    align: "left" | "right";
    button: HTMLButtonElement;
    key: string;
    label: string;
  }) => {
    menuAnchorRef.current = { align, button };
    setOpenMenu({
      align,
      key,
      label,
      menuId: key,
    });
  };

  const beginResize = useCallback((
    event: PointerEvent<HTMLElement> | globalThis.PointerEvent,
    key: string,
    measuredWidth?: number,
  ) => {
    if (!columnFeatures[key]?.resizable) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    closeHeaderMenu();

    const cell = "currentTarget" in event
      ? (event.currentTarget as HTMLElement).closest("th, td")
      : null;
    const widthFromCell = cell?.getBoundingClientRect().width;
    const currentWidth =
      columnWidths[key]
      ?? measuredWidth
      ?? widthFromCell
      ?? (key === rowHeaderKey ? DATA_GRID_ROW_HEADER_COLUMN_WIDTH : DATA_GRID_DEFAULT_COLUMN_WIDTH);

    const dragState: ResizeState = {
      key,
      startWidth: currentWidth,
      startX: event.clientX,
    };

    resizeDragRef.current = dragState;
    setResizing(dragState);

    const onPointerMove = (moveEvent: globalThis.PointerEvent) => {
      const drag = resizeDragRef.current;

      if (!drag) {
        return;
      }

      const features = columnFeatures[drag.key] ?? {
        filterable: false,
        resizable: false,
        sortable: false,
      };
      const nextWidth = Math.max(
        getMinColumnWidth(
          features.sortable,
          features.sortable || features.filterable,
          density,
        ),
        drag.startWidth + moveEvent.clientX - drag.startX,
      );

      drag.latest = nextWidth;
      setColumnWidths((current) => ({ ...current, [drag.key]: nextWidth }));
    };

    const finishResize = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", finishResize);
      window.removeEventListener("pointercancel", finishResize);

      const finished = resizeDragRef.current;
      resizeDragRef.current = null;
      setResizing(null);

      if (!finished || finished.latest === undefined) {
        return;
      }

      commitColumnWidths({
        ...columnWidthsRef.current,
        [finished.key]: finished.latest,
      });
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", finishResize);
    window.addEventListener("pointercancel", finishResize);
  }, [closeHeaderMenu, columnFeatures, columnWidths, commitColumnWidths, density, rowHeaderKey]);

  const handleBodyPointerDown = useCallback((event: PointerEvent<HTMLTableSectionElement>) => {
    const cell = (event.target as HTMLElement).closest<HTMLTableCellElement>(
      "td[data-column-key]",
    );

    if (!cell || cell.dataset.columnResizable !== "true") {
      return;
    }

    const columnKey = cell.dataset.columnKey;

    if (!columnKey || !columnFeatures[columnKey]?.resizable) {
      return;
    }

    const { right, width } = cell.getBoundingClientRect();

    if (event.clientX < right - RESIZE_HANDLE_WIDTH) {
      return;
    }

    beginResize(event, columnKey, width);
  }, [beginResize, columnFeatures]);

  const setColumnVisible = (key: string, visible: boolean) => {
    const next = { ...resolvedColumnVisibility, [key]: visible };

    if (!columnVisibility) {
      setInternalColumnVisibility(next);
    }

    if (!visible && sort?.key === key) {
      setSort(null);
    }

    onColumnVisibilityChange?.(next);
  };

  const applyView = useCallback((viewId: string) => {
    appliedViewRef.current = viewId;
    const view = views?.find((entry) => entry.id === viewId);
    const next = view
      ? Object.fromEntries((view.hiddenColumnKeys ?? []).map((key) => [key, false]))
      : {};

    if (!columnVisibility) {
      setInternalColumnVisibility(next);
    }

    if (sort && view?.hiddenColumnKeys?.includes(sort.key)) {
      setSort(null);
    }

    if (activeViewId === undefined) {
      setInternalActiveViewId(viewId);
    }

    onColumnVisibilityChange?.(next);
    onActiveViewChange?.(viewId);
  }, [activeViewId, columnVisibility, onActiveViewChange, onColumnVisibilityChange, sort, views]);

  useEffect(() => {
    if (activeViewId === undefined || activeViewId === appliedViewRef.current) {
      return;
    }

    applyView(activeViewId);
  }, [activeViewId, applyView]);

  const colSpan = visibleGridColumns.length + (leadingRowHeader ? 1 : 0);

  const virtualWindow = useMemo(() => {
    if (!virtualized) {
      return {
        offset: 0,
        items: displayRows,
        paddingTop: 0,
        paddingBottom: 0,
      };
    }

    const start = Math.max(0, Math.floor(scrollTop / resolvedRowHeight) - OVERSCAN);
    const visibleCount = Math.ceil(viewportHeight / resolvedRowHeight) + OVERSCAN * 2;
    const end = Math.min(displayRows.length, start + visibleCount);
    const items = displayRows.slice(start, end);

    return {
      offset: start,
      items,
      paddingTop: start * resolvedRowHeight,
      paddingBottom: Math.max(0, (displayRows.length - end) * resolvedRowHeight),
    };
  }, [displayRows, resolvedRowHeight, scrollTop, viewportHeight, virtualized]);

  const renderDataRow = (entry: Extract<DataGridDisplayRow, { kind: "data" }>) => {
    const { row, depth, expandable, expanded, hasChildren } = entry;
    const detailOpen = masterDetail && detailIds.has(row.id);
    const showTreeToggle = layout === "tree" && expandable;
    const rowHeaderWidth = rowHeaderKey ? renderedColumnWidths[rowHeaderKey] : undefined;
    const rowHeaderStyle = rowHeaderWidth
      ? { minWidth: rowHeaderWidth, width: rowHeaderWidth }
      : leadingRowHeader
        ? { minWidth: DATA_GRID_ROW_HEADER_COLUMN_WIDTH, width: DATA_GRID_ROW_HEADER_COLUMN_WIDTH }
        : undefined;

    return (
      <Fragment key={row.id}>
        <tr data-row-kind="data">
          {hasRowHeader ? (
            <th className={styles.rowHeader} scope="row" style={rowHeaderStyle}>
              <span className={styles.rowHeaderInner} style={{ paddingLeft: depth * 14 }}>
                {masterDetail ? (
                  <button
                    aria-expanded={detailOpen}
                    aria-label={
                      detailOpen
                        ? `Hide details for ${getRowHeaderText(row, rowHeaderKey)}`
                        : `Show details for ${getRowHeaderText(row, rowHeaderKey)}`
                    }
                    className={styles.expandButton}
                    onClick={() => toggleDetail(row.id)}
                    type="button"
                  >
                    <FontAwesomeIcon className={styles.chevron} icon={detailOpen ? faChevronDown : faChevronRight} />
                  </button>
                ) : null}
                {showTreeToggle ? (
                  <button
                    aria-expanded={expanded}
                    aria-label={
                      expanded
                        ? `Collapse ${getRowHeaderText(row, rowHeaderKey)}`
                        : `Expand ${getRowHeaderText(row, rowHeaderKey)}`
                    }
                    className={styles.expandButton}
                    onClick={() => toggleTreeExpand(row.id)}
                    type="button"
                  >
                    <FontAwesomeIcon className={styles.chevron} icon={expanded ? faChevronDown : faChevronRight} />
                  </button>
                ) : layout === "tree" && !hasChildren ? (
                  <span aria-hidden="true" className={styles.expandSpacer} />
                ) : null}
                <span className={styles.rowHeaderLabel}>{getRowHeaderContent(row, rowHeaderKey)}</span>
              </span>
            </th>
          ) : null}
          {visibleDataColumns.map((column) => (
            <td
              data-align={column.align ?? "left"}
              data-column-key={column.key}
              data-column-resizable={columnFeatures[column.key].resizable}
              key={column.key}
              style={
                renderedColumnWidths[column.key]
                  ? { width: renderedColumnWidths[column.key], minWidth: renderedColumnWidths[column.key] }
                  : undefined
              }
            >
              {row.values[column.key]}
            </td>
          ))}
        </tr>
        {detailOpen && getDetailContent ? (
          <tr className={styles.detailRow} key={`${row.id}-detail`}>
            <td className={styles.detailCell} colSpan={colSpan}>
              {getDetailContent(row)}
            </td>
          </tr>
        ) : null}
      </Fragment>
    );
  };

  const renderDisplayRow = (entry: DataGridDisplayRow) => {
    if (entry.kind === "group") {
      return (
        <tr className={styles.groupRow} key={entry.id}>
          <td className={styles.groupCell} colSpan={colSpan}>
            <button
              aria-expanded={entry.expanded}
              className={styles.groupButton}
              onClick={() => toggleGroup(entry.id)}
              type="button"
            >
              <FontAwesomeIcon className={styles.chevron} icon={entry.expanded ? faChevronDown : faChevronRight} />
              <span>{entry.label}</span>
              <span className={styles.groupCount}>{entry.count}</span>
            </button>
          </td>
        </tr>
      );
    }

    return renderDataRow(entry);
  };

  return (
    <div className={styles.frame} data-column-menu-open={columnMenuOpen || undefined}>
      {showToolbar ? (
        <div className={styles.toolbar}>
          <div className={styles.toolbarTitle}>{caption}</div>
          <div className={styles.toolbarActions}>
            {views?.length ? (
              <label className={styles.viewControl}>
                <span className={styles.visuallyHidden}>{t("dataGrid.savedView", "Saved view")}</span>
                <select
                  aria-label={t("dataGrid.savedView", "Saved view")}
                  className={styles.viewSelect}
                  value={views.some((view) => view.id === selectedViewId) ? selectedViewId : ""}
                  onChange={(event) => applyView(event.target.value)}
                >
                  <option value="">{t("dataGrid.allColumns", "All columns")}</option>
                  {views.map((view) => (
                    <option key={view.id} value={view.id}>
                      {view.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            {columnManager ? (
              <div className={styles.columnManager} ref={columnManagerRef}>
                <button
                  aria-expanded={columnMenuOpen}
                  aria-haspopup="true"
                  className={styles.columnsButton}
                  onClick={() => setColumnMenuOpen((current) => !current)}
                  type="button"
                >
                  {t("dataGrid.columns", "Columns")}
                </button>
                {columnMenuOpen ? (
                  <div aria-label={t("dataGrid.columnVisibility", "Column visibility")} className={styles.columnsMenu} role="group">
                    <span className={styles.columnsHeading}>{t("dataGrid.showColumns", "Show columns")}</span>
                    {dataColumns.map((column) => (
                      <label className={styles.columnOption} key={column.key}>
                        <input
                          checked={resolvedColumnVisibility[column.key] !== false}
                          type="checkbox"
                          onChange={(event) => setColumnVisible(column.key, event.target.checked)}
                        />
                        <span>{column.label}</span>
                      </label>
                    ))}
                    <button
                      className={styles.columnsReset}
                      onClick={() => {
                        if (!columnVisibility) setInternalColumnVisibility({});
                        onColumnVisibilityChange?.({});
                      }}
                      type="button"
                    >
                      {t("dataGrid.showAll", "Show all")}
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : caption ? (
        <div className={styles.caption}>{caption}</div>
      ) : null}
      <div className={styles.gridBody}>
        <div
          ref={wrapRef}
          className={styles.wrap}
          data-bordered={bordered}
          data-density={density}
          data-filterable={Object.values(columnFeatures).some((feature) => feature.filterable)}
          data-resizable={Object.values(columnFeatures).some((feature) => feature.resizable)}
          data-resizing={Boolean(resizing)}
          data-sortable={Object.values(columnFeatures).some((feature) => feature.sortable)}
          data-sticky-column={stickyFirstColumn}
          data-sticky-header={stickyHeader}
          data-striped={striped}
          onScroll={(event) => {
            if (virtualized) {
              setScrollTop(event.currentTarget.scrollTop);
            }
          }}
          style={{ maxHeight: viewportHeight }}
        >
          <table className={styles.grid}>
            {caption ? <caption className={styles.visuallyHidden}>{caption}</caption> : null}
            <colgroup>
              {leadingRowHeader ? (
                <col key="row-header" style={{ width: DATA_GRID_ROW_HEADER_COLUMN_WIDTH }} />
              ) : null}
              {visibleGridColumns.map((column) => (
                <col
                  key={column.key}
                  style={{ width: renderedColumnWidths[column.key] ?? columnWidthDefaults[column.key] }}
                />
              ))}
            </colgroup>
            <thead>
              <tr>
                {leadingRowHeader ? (
                  <th className={styles.corner} scope="col">
                    {rowHeader?.label ?? ""}
                  </th>
                ) : null}
                {visibleGridColumns.map((column) => (
                  <th
                    aria-sort={
                      columnFeatures[column.key].sortable
                        ? sort?.key === column.key
                          ? sort.direction
                          : "none"
                        : undefined
                    }
                    className={column.key === rowHeaderKey ? styles.corner : undefined}
                    data-column-resizable={columnFeatures[column.key].resizable}
                    data-filter-active={Boolean(filters[column.key]?.trim())}
                    data-menu-open={openMenu?.key === column.key}
                    key={column.key}
                    scope="col"
                    style={
                      renderedColumnWidths[column.key]
                        ? { width: renderedColumnWidths[column.key], minWidth: renderedColumnWidths[column.key] }
                        : undefined
                    }
                  >
                    <HeaderContent
                      filterActive={Boolean(filters[column.key]?.trim())}
                      filterable={columnFeatures[column.key].filterable}
                      label={column.label}
                      menuId={column.key}
                      sortDirection={sort?.key === column.key ? sort.direction : undefined}
                      sortable={columnFeatures[column.key].sortable}
                      menuOpen={openMenu?.key === column.key}
                      onMenuToggle={(button) => {
                        if (openMenu?.key === column.key) {
                          closeHeaderMenu();
                          return;
                        }

                        openHeaderMenu({
                          align: column.key === rowHeaderKey ? "left" : "right",
                          button,
                          key: column.key,
                          label: column.label,
                        });
                      }}
                      onSort={() => toggleSort(column.key)}
                    />
                    {columnFeatures[column.key].resizable ? (
                      <ColumnResizeHandle
                        onResizeStart={(event) => beginResize(event, column.key)}
                      />
                    ) : null}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody onPointerDown={handleBodyPointerDown}>
              {virtualized && virtualWindow.paddingTop > 0 ? (
                <tr aria-hidden="true" className={styles.spacerRow}>
                  <td colSpan={colSpan} style={{ height: virtualWindow.paddingTop, padding: 0 }} />
                </tr>
              ) : null}
              {virtualWindow.items.map((entry) => renderDisplayRow(entry))}
              {virtualized && virtualWindow.paddingBottom > 0 ? (
                <tr aria-hidden="true" className={styles.spacerRow}>
                  <td colSpan={colSpan} style={{ height: virtualWindow.paddingBottom, padding: 0 }} />
                </tr>
              ) : null}
              {!displayRows.length ? (
                <tr>
                  <th className={styles.rowHeader} scope="row">
                    {t("dataGrid.noRows", "No rows")}
                  </th>
                  <td className={styles.empty} colSpan={Math.max(colSpan - 1, 1)}>
                    {t("dataGrid.noMatchingRows", "No matching rows.")}
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
          {onLoadMore || hasMore ? (
            <div className={styles.infiniteFooter} ref={sentinelRef}>
              {loadingMore
                ? t("dataGrid.loadingMore", "Loading more…")
                : hasMore
                  ? t("dataGrid.scrollForMore", "Scroll for more")
                  : t("dataGrid.endOfResults", "End of results")}
            </div>
          ) : null}
        </div>
        {openMenu ? (
          <div className={styles.menuHost} ref={menuHostRef}>
            <GridHeaderMenu
              ref={menuRef}
              filter={filters[openMenu.key] ?? ""}
              filterable={openMenuFeatures?.filterable ?? false}
              label={openMenu.label}
              menuId={openMenu.menuId}
              sortDirection={sort?.key === openMenu.key ? sort.direction : undefined}
              sortable={openMenuFeatures?.sortable ?? false}
              onFilterChange={(filter) =>
                setFilters((current) => ({ ...current, [openMenu.key]: filter }))
              }
              onMenuClose={closeHeaderMenu}
              onSortDirection={(direction) => setSortDirection(openMenu.key, direction)}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ColumnResizeHandle({
  onResizeStart,
}: {
  onResizeStart: (event: PointerEvent<HTMLSpanElement>) => void;
}) {
  return (
    <span
      aria-hidden="true"
      className={styles.columnResizeHandle}
      onPointerDown={onResizeStart}
    />
  );
}

function HeaderContent({
  filterActive,
  filterable,
  label,
  menuId,
  menuOpen,
  sortDirection,
  sortable,
  onMenuToggle,
  onSort,
}: {
  filterActive: boolean;
  filterable: boolean;
  label: string;
  menuId: string;
  menuOpen: boolean;
  sortDirection?: "ascending" | "descending";
  sortable: boolean;
  onMenuToggle: (button: HTMLButtonElement) => void;
  onSort: () => void;
}) {
  const hasMenu = sortable || filterable;

  const sortLabel = sortDirection === "ascending"
    ? `${label}, sorted ascending`
    : sortDirection === "descending"
      ? `${label}, sorted descending`
      : `Sort by ${label}`;

  return (
    <span className={styles.headerCell}>
      {sortable ? (
        <button
          aria-label={sortLabel}
          className={styles.sortButton}
          type="button"
          onClick={onSort}
        >
          <span className={styles.sortButtonLabel} title={label}>
            {label}
          </span>
        </button>
      ) : (
        <span className={styles.headerLabel}>
          <span className={styles.sortButtonLabel} title={label}>
            {label}
          </span>
        </span>
      )}
      {sortable || hasMenu ? (
        <span className={styles.headerControls}>
          {sortable ? (
            <span
              aria-hidden="true"
              className={styles.sortIndicator}
              data-direction={sortDirection ?? "none"}
            />
          ) : null}
          {hasMenu ? (
            <button
              aria-controls={`data-grid-menu-${menuId}`}
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              aria-label={
                filterActive
                  ? `${label} filter active. Open column options.`
                  : sortable && filterable
                    ? `Open ${label} sort and filter options`
                    : sortable
                      ? `Open ${label} sort options`
                      : `Open ${label} filter options`
              }
              className={styles.menuButton}
              data-filter-active={filterActive}
              type="button"
              onClick={(event) => onMenuToggle(event.currentTarget)}
            >
              {filterActive ? (
                <FontAwesomeIcon className={styles.menuFilterIcon} icon={faFilter} />
              ) : (
                <span aria-hidden="true" className={styles.menuChevron} />
              )}
            </button>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}

const GridHeaderMenu = forwardRef(function GridHeaderMenu(
  {
    filter,
    filterable,
    label,
    menuId,
    sortDirection,
    sortable,
    onFilterChange,
    onMenuClose,
    onSortDirection,
  }: {
    filter: string;
    filterable: boolean;
    label: string;
    menuId: string;
    sortDirection?: "ascending" | "descending";
    sortable: boolean;
    onFilterChange: (filter: string) => void;
    onMenuClose: () => void;
    onSortDirection: (direction: SortState["direction"] | null) => void;
  },
  ref: Ref<HTMLSpanElement>,
) {
  const { t } = useOpusI18n();
  return (
    <span
      ref={ref}
      className={styles.headerMenu}
      id={`data-grid-menu-${menuId}`}
      role="dialog"
      tabIndex={-1}
      aria-label={t("dataGrid.columnOptions", "{label} column options", { label })}
    >
      {sortable ? (
        <span className={styles.menuSection}>
          <span className={styles.menuLabel}>{t("dataGrid.sort", "Sort")}</span>
          <button
            aria-pressed={sortDirection === "ascending"}
            className={styles.menuAction}
            type="button"
            onClick={() => onSortDirection("ascending")}
          >
            {t("dataGrid.ascending", "Ascending")}
          </button>
          <button
            aria-pressed={sortDirection === "descending"}
            className={styles.menuAction}
            type="button"
            onClick={() => onSortDirection("descending")}
          >
            {t("dataGrid.descending", "Descending")}
          </button>
          <button
            aria-pressed={sortDirection ? false : undefined}
            className={styles.menuAction}
            type="button"
            onClick={() => onSortDirection(null)}
          >
            {t("dataGrid.clearSort", "Clear sort")}
          </button>
        </span>
      ) : null}
      {filterable ? (
        <span className={styles.menuSection}>
          <span className={styles.menuLabel}>{t("dataGrid.filter", "Filter")}</span>
          <input
            aria-label={t("dataGrid.filterAria", "Filter {label}", { label })}
            className={styles.filterInput}
            placeholder={t("dataGrid.searchAria", "Search {label}", { label })}
            value={filter}
            onChange={(event) => onFilterChange(event.target.value)}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === "Escape") {
                event.preventDefault();
                onMenuClose();
              }
            }}
          />
          {filter ? (
            <button className={styles.menuAction} type="button" onClick={() => onFilterChange("")}>
              {t("dataGrid.clearFilter", "Clear filter")}
            </button>
          ) : null}
        </span>
      ) : null}
    </span>
  );
});
