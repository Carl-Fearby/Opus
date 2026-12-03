import type {
  ComponentCategory,
  ControlSettings,
  ControlSettingsBySlug,
  ControlSlug,
} from "./types";
import { getDefaultSettings } from "./defaults";
import {
  getSectionDemoSlots,
  getSectionLayoutConfigFromSettings,
  usesNestedContentRow,
} from "@/lib/layout/sectionLayout";
import {
  buildDataGridColumns,
  dataGridPivotConfig,
  dataGridRows,
  dataGridTreeRows,
  formatDataGridColumnsForUsage,
  formatDataGridRowsForUsage,
} from "./dataGridDemoData";
import {
  chartDemoSeries,
  chartUsesSeries,
  formatChartDataForUsage,
  formatChartSeriesForUsage,
  getChartPreviewData,
  getChartUsageDataMode,
} from "./chartDemoData";
import { worldMapRegionIds } from "opus-react";
import { isChartSlug } from "./chartCatalog";
import {
  demoPipelineStages,
  formatPipelineStagesForUsage,
  formatPipelineTotalValue,
} from "./pipelineDemoData";
import { getDealsOverTimeDemoData } from "./dealsOverTimeDemoData";
import {
  brokenReactCode,
  correctedReactCode,
} from "@/components/control-detail/ControlDetail/DiffViewerDemoCode";
import { demoRecentActivity } from "./recentActivityDemoData";
import { demoNotesActivity } from "./notesActivityDemoData";
import { testLayoutMenu } from "./testLayoutDemoData";
import { demoTopPerformingUsers } from "./topPerformingUsersDemoData";
import {
  formatUserProfilePhotoUploadModalUsage,
  formatUserProfileUsageAfterState,
  parseUserProfileMenuItems,
} from "./userProfileDemoData";
import {
  formatAvatarGroupItemsForUsage,
  formatBottomNavItemsForUsage,
  formatBreadcrumbItemsForUsage,
  formatCalendarEventsForUsage,
  formatCascaderOptionsForUsage,
  formatChoiceChipOptionsForUsage,
  formatContentTimelineGroupsForUsage,
  formatContentTimelineItemsForUsage,
  formatDescriptionListItemsForUsage,
  formatDockLayoutProps,
  formatThreePaneLayoutProps,
  formatDualListAvailableForUsage,
  formatDualListSelectedForUsage,
  formatFilterConditionsForUsage,
  formatFilterSelectGroupsForUsage,
  formatInspectorFieldsForUsage,
  formatJsonValueForUsage,
  formatKanbanCardsForUsage,
  formatKanbanColumnsForUsage,
  formatKanbanMembersForUsage,
  formatKanbanTagsForUsage,
  formatLayoutTileChildren,
  formatListItemsForUsage,
  formatMasonryItemsForUsage,
  formatMultiSelectOptionsForUsage,
  formatObjectLiteral,
  formatPermissionsForUsage,
  formatPermissionsResourcesForUsage,
  formatPermissionsRolesForUsage,
  formatPropertyInspectorItemsForUsage,
  formatPropertyItemsForUsage,
  formatQueryGroupForUsage,
  formatRailItemsForUsage,
  formatResourcePlannerItemsForUsage,
  formatResourcePlannerResourcesForUsage,
  formatRulesForUsage,
  formatSchedulerEventsForUsage,
  formatScrollAreaContent,
  formatSegmentedControlOptionsForUsage,
  formatSplitActionsForUsage,
  formatStatTilesForUsage,
  formatTilesForUsage,
  formatTransferListAvailableForUsage,
  formatTreeSelectNodesForUsage,
  formatTreeViewNodesForUsage,
} from "./usageDemoFormatters";
import { demoUpcomingTasks } from "./upcomingTasksDemoData";
import { formatModelAssetsForUsage } from "@/lib/models/vx27Assets";
import { formatIconBadgeToolbarUsage } from "./iconBadgeDemoData";
import {
  gaugePreviewValue,
  getGaugeFooter,
  getGaugeTrackColor,
  getGaugeValueColor,
} from "./dashboardWidgetData";
import { getFontAwesomeIconOption } from "@/lib/fontAwesomeIconCatalog";
import {
  buildMegaMenuPreviewConfig,
  formatMegaMenuMenusForUsage,
} from "./megaMenuDemo";
import {
  formatTopNavigationMenusForUsage,
  topNavigationDemoMenus,
} from "./topNavigationDemo";
import { formatFullUsageComponent, splitUsageCode } from "./usageCode";
import { generateAppSetupPlaygroundCode } from "./appSetupBoilerplate";
import {
  generate403PlaygroundCode,
  generate404PlaygroundCode,
} from "./errorPageBoilerplate";

const radioOptions = [
  { label: "Personal", value: "personal" },
  { label: "Business", value: "business" },
  { label: "Enterprise", value: "enterprise" },
];

type FieldUsageSettings = {
  error?: string;
  errorEnabled?: boolean;
  help?: string;
  helpEnabled?: boolean;
  label: string;
  labelPosition: string;
  mode: string;
  radius: string;
  transparency?: string;
  gradient?: boolean;
  required?: boolean;
  size?: string;
};

type NativeInputUsageSettings = {
  autoCapitalize: string;
  autoComplete: string;
  autoCorrect: boolean;
  autoFocus: boolean;
  disabled: boolean;
  enterKeyHint: string;
  inputMode: string;
  name: string;
  readOnly: boolean;
  spellCheck: boolean;
};

function nativeInputUsageProps(settings: NativeInputUsageSettings): string[] {
  return [
    ...(settings.name ? [formatStringProp("name", settings.name)] : []),
    ...(settings.autoComplete ? [formatStringProp("autoComplete", settings.autoComplete)] : []),
    formatStringProp("autoCapitalize", settings.autoCapitalize),
    formatStringProp("autoCorrect", settings.autoCorrect ? "on" : "off"),
    formatBoolProp("spellCheck", settings.spellCheck),
    ...(settings.inputMode ? [formatStringProp("inputMode", settings.inputMode)] : []),
    ...(settings.enterKeyHint ? [formatStringProp("enterKeyHint", settings.enterKeyHint)] : []),
    ...(settings.autoFocus ? [formatBoolProp("autoFocus", true)] : []),
    ...(settings.readOnly ? [formatBoolProp("readOnly", true)] : []),
    ...(settings.disabled ? [formatBoolProp("disabled", true)] : []),
  ];
}

function toStateName(label: string): string {
  const words = label
    .trim()
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean);

  if (!words.length) {
    return "value";
  }

  return words
    .map((word, index) => {
      const lower = word.toLowerCase();
      return index === 0 ? lower : lower[0].toUpperCase() + lower.slice(1);
    })
    .join("");
}

function toSetter(state: string): string {
  return `set${state[0].toUpperCase()}${state.slice(1)}`;
}

function quote(value: string): string {
  return JSON.stringify(value);
}

function codeLines(value: string): string {
  return `[\n${value
    .split("\n")
    .map((line) => `  '${line.replaceAll("\\", "\\\\").replaceAll("'", "\\'")}',`)
    .join("\n")}\n].join("\\n")`;
}

function formatStringProp(name: string, value: string): string {
  return `${name}=${quote(value)}`;
}

function formatBoolProp(name: string, value: boolean): string {
  return `${name}={${value}}`;
}

function formatNumberProp(name: string, value: number): string {
  return `${name}={${value}}`;
}

function formatExpressionProp(name: string, expression: string): string {
  return `${name}={${expression}}`;
}

function formatSelfClosing(props: string[]): string {
  if (!props.length) {
    return " />";
  }

  if (props.length === 1) {
    return ` ${props[0]} />`;
  }

  return `\n  ${props.join("\n  ")}\n/>`;
}

function formatSelfClosingElement(
  tagName: string,
  props: string[],
  indent = "",
): string {
  if (!props.length) {
    return `${indent}<${tagName} />`;
  }

  if (props.length === 1) {
    return `${indent}<${tagName} ${props[0]} />`;
  }

  return `${indent}<${tagName}\n${props.map((prop) => `${indent}  ${prop}`).join("\n")}\n${indent}/>`;
}

function formatOpeningProps(props: string[]): string {
  if (!props.length) {
    return "";
  }

  if (props.length === 1) {
    return ` ${props[0]}`;
  }

  return `\n  ${props.join("\n  ")}\n`;
}

function escapeJsxText(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/{/g, "&#123;")
    .replace(/}/g, "&#125;");
}

function formatJsxParagraphContent(content: string, indent = "  "): string {
  const paragraphs = content
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (!paragraphs.length) {
    return "";
  }

  return paragraphs
    .map((paragraph) => {
      const lines = paragraph.split("\n");

      if (lines.length === 1) {
        return `${indent}<p>${escapeJsxText(paragraph)}</p>`;
      }

      const body = lines
        .map((line, index) => {
          const lineText = escapeJsxText(line);
          return index === 0
            ? lineText
            : `\n${indent}  <br />\n${indent}  ${lineText}`;
        })
        .join("");

      return `${indent}<p>\n${indent}  ${body}\n${indent}</p>`;
    })
    .join("\n");
}

function formatJsxRichContent(content: string, indent = "  "): string {
  const paragraphs = content
    .split(/\n\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (!paragraphs.length) {
    return "";
  }

  return paragraphs
    .map((paragraph) => {
      const lines = paragraph.split("\n");

      if (lines.length === 1) {
        return `${indent}<p>{${quote(paragraph)}}</p>`;
      }

      const body = lines
        .map((line, index) => {
          const lineNode = `{${quote(line)}}`;
          return index === 0
            ? lineNode
            : `\n${indent}  <br />\n${indent}  ${lineNode}`;
        })
        .join("");

      return `${indent}<p>\n${indent}  ${body}\n${indent}</p>`;
    })
    .join("\n");
}

function fieldProps(
  settings: FieldUsageSettings,
  options?: { includeSize?: boolean },
) {
  const props = [
    formatStringProp("label", settings.label),
    formatStringProp("mode", settings.mode),
    formatStringProp("labelPosition", settings.labelPosition),
    formatStringProp("radius", settings.radius),
    formatStringProp("transparency", settings.transparency ?? "standard"),
    ...(settings.gradient ? [formatBoolProp("gradient", true)] : []),
  ];

  if (settings.required) {
    props.push(formatBoolProp("required", true));
  }

  if (settings.errorEnabled) {
    props.push(formatStringProp("error", settings.error ?? ""));
  }

  if (settings.helpEnabled) {
    props.push(formatStringProp("help", settings.help ?? ""));
  }

  if ((options?.includeSize ?? true) && settings.size && settings.size !== "md") {
    props.push(formatStringProp("size", settings.size));
  }

  return props;
}

function importLine(components: string[]): string {
  return `import { ${components.join(", ")} } from "opus-react";`;
}

function wrapDashboardWidget(
  content: string,
  components: string[],
  options?: {
    dataComponent?: string;
    height?: string;
    title?: string;
    width?: string;
    wrap?: boolean;
  },
) {
  if (options?.wrap === false) {
    return `${importLine(components)}

${content}`;
  }

  const containerProps = [
    options?.title ? ` title=${quote(options.title)}` : "",
    options?.dataComponent
      ? ` data-component=${quote(options.dataComponent)}`
      : "",
    options?.height && options.height !== "auto"
      ? ` height=${quote(options.height)}`
      : "",
    options?.width ? ` width=${quote(options.width)}` : "",
  ].join("");

  return `${importLine(["DashboardContentContainer", ...components])}

<DashboardContentContainer${containerProps}>
${content}
</DashboardContentContainer>`;
}

function maybeWrapDashboardContent(
  content: string,
  options: {
    dataComponent: string;
    height?: string;
    width: string;
    wrap: boolean;
  },
) {
  if (!options.wrap) {
    return content;
  }

  const heightProp =
    options.height && options.height !== "auto"
      ? ` height=${quote(options.height)}`
      : "";

  return `<DashboardContentContainer data-component=${quote(options.dataComponent)}${heightProp} width=${quote(options.width)}>
${content
  .split("\n")
  .map((line) => (line ? `  ${line}` : line))
  .join("\n")}
</DashboardContentContainer>`;
}

function usageClientPrefix(includeUseState = true): string {
  return includeUseState
    ? `"use client";\n\nimport { useState } from "react";`
    : `"use client";`;
}

function controlledFieldUsage(
  components: string[],
  tagName: string,
  state: string,
  props: string[],
  options?: { children?: string; initial?: string },
): string {
  const initial = options?.initial ?? '""';
  const header = `${usageClientPrefix()}\n${importLine(components)}\n\nconst [${state}, ${toSetter(state)}] = useState(${initial});`;

  if (options?.children) {
    return `${header}\n\n<${tagName}${formatOpeningProps(props)}>\n${options.children}\n</${tagName}>`;
  }

  return `${header}\n\n<${tagName}${formatSelfClosing(props)}`;
}

function interactiveUsage({
  afterState = [],
  components,
  extraImports = [],
  preamble = [],
  state = [],
  jsx,
}: {
  afterState?: string[];
  components: string[];
  extraImports?: string[];
  preamble?: string[];
  state: string[];
  jsx: string;
}): string {
  const includeUseState = [...state, ...afterState].some((line) =>
    line.includes("useState"),
  );
  const importsBlock = [
    usageClientPrefix(includeUseState),
    ...extraImports,
    importLine(components),
    ...preamble,
    ...state,
    ...afterState,
  ]
    .filter(Boolean)
    .join("\n");
  const trimmedJsx = jsx.trim();
  const returnBody = trimmedJsx.startsWith("(")
    ? trimmedJsx.replace(/;$/, "")
    : trimmedJsx.startsWith("<")
      ? `(\n${trimmedJsx
          .split("\n")
          .map((line) => (line ? `  ${line}` : line))
          .join("\n")}\n)`
      : trimmedJsx.endsWith(";")
        ? trimmedJsx.slice(0, -1)
        : trimmedJsx;

  return `${importsBlock}\n\nreturn ${returnBody};`;
}

function generateUsageCodeContent(
  slug: ControlSlug,
  settings: ControlSettings,
  category?: ComponentCategory,
): string {
  const id = slug;

  if (isChartSlug(slug)) {
    const s = settings as ControlSettingsBySlug[typeof slug];
    const includeSeries = chartUsesSeries(s.variant);
    const previewData = getChartPreviewData(slug);
    const props = [
      formatExpressionProp("data", "data"),
      ...(includeSeries ? [formatExpressionProp("series", "series")] : []),
      formatStringProp("variant", s.variant),
      formatStringProp("title", s.title),
      ...(s.palette !== "opus" ? [formatStringProp("palette", s.palette)] : []),
      ...(s.height !== 280 ? [formatNumberProp("height", s.height)] : []),
      ...(s.maximise ? [formatBoolProp("maximise", true)] : []),
      ...(s.showAxis ? [formatBoolProp("showAxis", true)] : []),
      ...(s.showGrid ? [formatBoolProp("showGrid", true)] : []),
      ...(s.showLegend ? [] : [formatBoolProp("showLegend", false)]),
      ...(s.showValues ? [formatBoolProp("showValues", true)] : []),
      ...(s.xAxisLabel ? [formatStringProp("xAxisLabel", s.xAxisLabel)] : []),
      ...(s.yAxisLabel ? [formatStringProp("yAxisLabel", s.yAxisLabel)] : []),
      ...(s.highlightLabel
        ? [formatStringProp("highlightLabel", s.highlightLabel)]
        : []),
    ];
    const dataMode = getChartUsageDataMode(s.variant);
    const mapUsageNote =
      s.variant === "choropleth"
        ? `// Choropleth regions use region ids: ${worldMapRegionIds.join(", ")}\n\n`
        : s.variant === "geo-map" || s.variant === "bubble-map"
          ? "// Geo points use lat/lng coordinates from your data.\n\n"
          : "";
    return `${usageClientPrefix(false)}\n${importLine(["Chart"])}

${mapUsageNote}const data = ${formatChartDataForUsage(previewData, dataMode)};

${
  includeSeries
    ? `const series = ${formatChartSeriesForUsage(chartDemoSeries)};

`
    : ""
}return <Chart${formatSelfClosing(props)};`;
  }

  switch (slug) {
    case "infinite-selectable-list": {
      const s = settings as ControlSettingsBySlug["infinite-selectable-list"];
      return `${usageClientPrefix(true)}
${importLine(["InfiniteSelectableList"])}

const senders = ["Emma Davis", "Michael Brown", "Olivia Wilson", "Noah Patel", "Sophia Carter", "James Smith"];
const subjects = ["Quarterly pipeline review", "Signed agreement ready", "Tomorrow's customer workshop", "Updated implementation plan", "Pricing approval required", "Notes from our discovery call"];
const previews = ["I've added the latest figures and comments for the team…", "The completed document is attached for your records…", "Here is the agenda and the final list of attendees…", "We've incorporated the dependencies discussed yesterday…", "Could you review the revised commercial terms today?", "Thanks for the conversation — these are the agreed actions…"];

function createMessages(count, start = 0) {
  return Array.from({ length: count }, (_, offset) => {
    const index = start + offset;
    return {
      id: \`mail-\${index}\`,
      sender: senders[index % senders.length],
      subject: subjects[(index * 3) % subjects.length],
      preview: previews[(index * 5) % previews.length],
      time: index < 2 ? "Just now" : \`\${(index % 58) + 2}m\`,
      unread: index % 4 === 0,
    };
  });
}

const [items, setItems] = useState(() => createMessages(30));
const [selectedIds, setSelectedIds] = useState<string[]>([]);

return (
  <InfiniteSelectableList
    ariaLabel="Inbox messages"
    items={items}
    height={440}
    itemHeight={76}
    getItemId={(item) => item.id}
    selectedIds={selectedIds}
    selectionIndicator="${s.selectionIndicator}"
    hasMore={${s.hasMore} && items.length < ${s.virtualItemCount}}
    ${s.hasMore && s.scrollbarSizing === "virtual" ? `totalItemCount={${s.virtualItemCount}}` : ""}
    onLoadMore={() =>
      setItems((current) => [
        ...current,
        ...createMessages(Math.min(20, ${s.virtualItemCount} - current.length), current.length),
      ])
    }
    onSelectionChange={(ids, context) => {
      setSelectedIds(ids);
      console.log("Selection changed", { ids, ...context });
    }}
    onFocusedItemChange={(id, item) => console.log("Focused message", { id, item })}
    onItemActivate={(item) => console.log("Open message", item)}
    renderItem={(item) => (
      <article
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr) auto",
          alignItems: "center",
          gap: 10,
          height: "100%",
          minWidth: 0,
        }}
      >
        <span style={{ display: "grid", minWidth: 0 }}>
          <strong>{item.sender}</strong>
          <span>{item.subject}</span>
          <small style={{ color: "var(--opus-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {item.preview}
          </small>
        </span>
        <time style={{ color: "var(--opus-muted)" }}>{item.time}</time>
      </article>
    )}
  />
);`;
    }
    case "virtual-list": {
      const s = settings as ControlSettingsBySlug["virtual-list"];
      const initialCount = s.hasMore ? 20 : s.virtualItemCount;
      const infiniteProps = s.hasMore
        ? `\n    hasMore={items.length < ${s.virtualItemCount}}\n    onLoadMore={() =>\n      setItems((current) => createItems(Math.min(20, ${s.virtualItemCount} - current.length), current.length, current))\n    }`
        : "";
      const totalProp = s.hasMore && s.scrollbarSizing === "virtual"
        ? `\n    totalItemCount={${s.virtualItemCount}}`
        : "";

      return `${usageClientPrefix(true)}
${importLine(["VirtualList"])}

const people = ["Emma Davis", "Michael Brown", "Olivia Wilson", "Noah Patel", "Sophia Carter", "James Smith"];
const companies = ["Acme Ltd", "Initech", "Global Corp", "Northstar", "Vertex Labs", "Summit Group"];
const activities = ["Opened the enterprise proposal", "Moved a deal to negotiation", "Scheduled a discovery call", "Added notes to the account", "Uploaded a signed agreement", "Requested a pricing review"];

function createItems(count, start = 0, existing = []) {
  return [
    ...existing,
    ...Array.from({ length: count }, (_, offset) => {
      const index = start + offset;
      return {
        id: index,
        name: people[index % people.length],
        company: companies[(index * 3) % companies.length],
        activity: activities[(index * 5) % activities.length],
        time: index < 2 ? "Just now" : \`\${(index % 58) + 2}m ago\`,
      };
    }),
  ];
}

const [items, setItems] = useState(() => createItems(${initialCount}));

return (
  <VirtualList
    items={items}
    height={400}
    itemHeight={80}${infiniteProps}${totalProp}
    getKey={(item) => item.id}
    renderItem={(item) => (
      <article style={{ display: "grid", gap: 4 }}>
        <strong>{item.name}</strong>
        <span>{item.activity}</span>
        <small style={{ color: "var(--opus-muted)" }}>
          {item.company} · {item.time}
        </small>
      </article>
    )}
    onItemClick={(item) => console.log(item)}
  />
);`;
    }
    case "product-tour": {
      const s = settings as ControlSettingsBySlug["product-tour"];
      return `${usageClientPrefix()}
${importLine(["Button", "ProductTour"])}

const [open, setOpen] = useState(${s.startOpen});
const [step, setStep] = useState(${Math.max(0, s.startStep)});
const steps = [
  {
    id: "navigation",
    target: '[data-opus-tour="top-navigation"]',
    fallbackTarget: "#create-tour",
    title: "Navigate the documentation",
    description: "Move between the guide, component catalogue, playground, and release history.",
    placement: "bottom",
  },
  {
    id: "ui-font",
    target: '[data-opus-tour="ui-font"]',
    fallbackTarget: "#create-tour",
    title: "Choose the UI font",
    description: "Select the typeface used by the catalogue shell and its documentation.",
    placement: "bottom",
  },
  {
    id: "ui-theme",
    target: '[data-opus-tour="ui-theme"]',
    fallbackTarget: "#create-tour",
    title: "Switch the UI theme",
    description: "Toggle the catalogue shell between light and dark mode independently of the component preview.",
    placement: "bottom",
  },
  {
    id: "ui-colours",
    target: '[data-opus-tour="ui-colours"]',
    fallbackTarget: "#create-tour",
    title: "Customise the catalogue colours",
    description: "Set the Base, Accent, and Secondary Accent colours used throughout the documentation UI.",
    placement: "bottom",
  },
  {
    id: "navigation-resize",
    target: '[data-opus-tour="navigation-resize"]',
    fallbackTarget: "#create-tour",
    title: "Resize the catalogue navigation",
    description: "Drag this bar, or focus it and use the arrow keys, to change the navigation width.",
    placement: "right",
  },
  {
    id: "catalogue",
    target: '[data-opus-tour="component-navigation"]',
    fallbackTarget: "#create-tour",
    title: "Browse the component catalogue",
    description: "Search or expand a category to find every Opus primitive, pattern, and lab.",
    placement: "right",
  },
  {
    id: "heading",
    target: '[data-opus-tour="component-heading"]',
    fallbackTarget: "#create-tour",
    title: "Understand the component",
    description: "The page heading identifies the component and summarises its intended role.",
    placement: "bottom",
  },
  {
    id: "preview",
    target: '[data-opus-tour="component-preview"]',
    fallbackTarget: "#create-tour",
    title: "Try the live preview",
    description: "Interact with the rendered component and open the same example in Playground or External view.",
    placement: "bottom",
  },
  {
    id: "preview-appearance",
    target: '[data-opus-tour="preview-appearance"]',
    fallbackTarget: "#create-tour",
    title: "Style only the component preview",
    description: "These Base, Accent, Secondary Accent, font, and theme controls are isolated from the catalogue UI.",
    placement: "bottom",
  },
  {
    id: "settings-resize",
    target: '[data-opus-tour="settings-resize"]',
    fallbackTarget: "#create-tour",
    title: "Resize the settings panel",
    description: "Drag this bar, or use it from the keyboard, to give component settings more or less room.",
    placement: "left",
  },
  {
    id: "settings",
    target: '[data-opus-tour="component-settings"]',
    fallbackTarget: "#create-tour",
    title: "Adjust component settings",
    description: "Change supported props here and see the preview and generated usage update together.",
    placement: "left",
  },
  {
    id: "documentation",
    target: '[data-opus-tour="component-documentation"]',
    fallbackTarget: "#create-tour",
    title: "Read the documentation",
    description: "Review usage guidance, props, accessibility behaviour, and composition relationships.",
    placement: "top",
  },
  {
    id: "usage",
    target: '[data-opus-tour="component-usage"]',
    fallbackTarget: "#create-tour",
    title: "Copy production-ready usage",
    description: "Copy the complete example or send it to Playground to adapt it for your application.",
    placement: "top",
  },
];

return (
  <>
    <Button id="create-tour" onClick={() => setOpen(true)}>Create a tour</Button>
    <ProductTour
      open={open}
      steps={steps}
      step={step}
      onStepChange={setStep}
      onDismiss={() => setOpen(false)}
      onComplete={() => setOpen(false)}
    />
  </>
);`;
    }
    case "mention-input": {
      const s = settings as ControlSettingsBySlug["mention-input"];
      const props = [
        formatStringProp("id", "comment"),
        ...fieldProps(s),
        ...(s.placeholderEnabled ? [formatStringProp("placeholder", s.placeholder)] : []),
        ...(s.disabled ? [formatBoolProp("disabled", true)] : []),
        formatExpressionProp("value", "value"),
        formatExpressionProp("options", "people"),
        formatExpressionProp("onChange", "setValue"),
        formatExpressionProp("onMention", "(person) => console.log(person)"),
      ];
      return `${usageClientPrefix()}\n${importLine(["MentionInputField"])}\n\nconst [value, setValue] = useState("");\nconst people = [{ id: "1", label: "Emma Davis", description: "Procurement" }];\n\nreturn <MentionInputField${formatSelfClosing(props)};`;
    }
    case "recurrence-editor": {
      const s = settings as ControlSettingsBySlug["recurrence-editor"];
      return `${usageClientPrefix()}\n${importLine(["RecurrenceEditor"])}\n\nconst [value, setValue] = useState({ frequency: ${quote(s.frequency)}, interval: ${Math.max(1, s.interval)}, weekdays: [1, 3, 5], ends: "never" });\n\nreturn <RecurrenceEditor value={value} onChange={setValue} />;`;
    }
    case "time-range-picker": {
      const s = settings as ControlSettingsBySlug["time-range-picker"];
      const props = [
        formatStringProp("id", "hours"),
        formatStringProp("label", s.label),
        formatStringProp("radius", s.radius),
        formatStringProp("transparency", s.transparency),
        ...(s.required ? [formatBoolProp("required", true)] : []),
        formatNumberProp("step", Math.max(60, s.step)),
        formatExpressionProp("value", "value"),
        formatExpressionProp("onChange", "setValue"),
      ];
      return `${usageClientPrefix()}\n${importLine(["TimeRangeField"])}\n\nconst [value, setValue] = useState({ start: ${quote(s.start)}, end: ${quote(s.end)} });\n\nreturn <TimeRangeField${formatSelfClosing(props)};`;
    }
    case "signature-pad": {
      const s = settings as ControlSettingsBySlug["signature-pad"];
      const props = [
        formatNumberProp("width", Math.max(200, s.width)),
        formatNumberProp("height", Math.max(120, s.height)),
        ...(s.disabled ? [formatBoolProp("disabled", true)] : []),
        formatExpressionProp("onChange", "(dataUrl) => console.log(dataUrl)"),
        formatExpressionProp("onClear", "() => console.log(\"Cleared\")"),
      ];
      return `${usageClientPrefix(false)}\n${importLine(["SignaturePad"])}\n\nreturn <SignaturePad${formatSelfClosing(props)};`;
    }
    case "diff-viewer": {
      const s = settings as ControlSettingsBySlug["diff-viewer"];
      const props = [
        formatExpressionProp("before", "originalCode"),
        formatExpressionProp("after", "correctedCode"),
        ...(s.heading ? [formatStringProp("heading", s.heading)] : []),
        formatStringProp("beforeLabel", s.beforeLabel),
        formatStringProp("afterLabel", s.afterLabel),
        formatStringProp("defaultView", s.defaultView),
        ...(s.showViewToggle ? [] : [formatBoolProp("showViewToggle", false)]),
      ];
      return `${usageClientPrefix(false)}\n${importLine(["DiffViewer"])}\n\nconst originalCode = ${codeLines(brokenReactCode)};\n\nconst correctedCode = ${codeLines(correctedReactCode)};\n\nreturn (\n  <DiffViewer${formatOpeningProps(props)}\n  />\n);`;
    }
    case "search-box": {
      const s = settings as ControlSettingsBySlug["search-box"];
      const categories = s.categories.split(",").map((label) => ({ label: label.trim(), value: label.trim().toLowerCase().replaceAll(" ", "-") }));
      const sharedProps = fieldProps(s).join(" ");
      const selectedCategory = categories.find((item) => item.label === s.category)?.value ?? categories[0]?.value ?? "";
      return `${usageClientPrefix()}\n${importLine(["SearchBox"])}\n\nconst categories = ${JSON.stringify(categories, null, 2)};\nconst [query, setQuery] = useState(${JSON.stringify(s.value)});\nconst [category, setCategory] = useState(${JSON.stringify(selectedCategory)});\n\nreturn <SearchBox ${sharedProps} labelVisuallyHidden={${!s.showLabel}} categories={categories} category={category} onCategoryChange={setCategory} placeholder=${quote(s.placeholder)} searchLabel=${quote(s.searchLabel)} value={query} onValueChange={setQuery} onSearch={(search, selectedCategory) => console.log({ search, category: selectedCategory })} />;`;
    }
    case "text-input": {
      const s = settings as ControlSettingsBySlug["text-input"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        ...nativeInputUsageProps(s),
        formatStringProp("type", "text"),
        ...(s.placeholderEnabled
          ? [formatStringProp("placeholder", s.placeholder)]
          : []),
        formatExpressionProp("value", state),
        formatExpressionProp(
          "onChange",
          `(event) => ${toSetter(state)}(event.target.value)`,
        ),
      ];
      return controlledFieldUsage(["TextField"], "TextField", state, props, {
        initial: quote(s.value ?? ""),
      });
    }
    case "email-input":
    case "password-input":
    case "search-input":
    case "url-input": {
      const s = settings as ControlSettingsBySlug["email-input"];
      const state = toStateName(s.label);
      const inputType =
        slug === "email-input"
          ? "email"
          : slug === "password-input"
            ? "password"
            : slug === "search-input"
              ? "search"
              : "url";
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        ...nativeInputUsageProps(s),
        formatStringProp("type", inputType),
        ...(slug === "search-input" && s.placeholderEnabled
          ? [formatStringProp("placeholder", s.placeholder ?? "")]
          : []),
        formatExpressionProp("value", state),
        formatExpressionProp(
          "onChange",
          `(event) => ${toSetter(state)}(event.target.value)`,
        ),
      ];
      return controlledFieldUsage(["TextField"], "TextField", state, props, {
        initial: quote(s.value ?? ""),
      });
    }
    case "textarea": {
      const s = settings as ControlSettingsBySlug["textarea"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        ...nativeInputUsageProps(s),
        ...(s.placeholderEnabled
          ? [formatStringProp("placeholder", s.placeholder)]
          : []),
        ...(s.maxCharsEnabled
          ? [formatNumberProp("maxChars", s.maxChars)]
          : []),
        formatExpressionProp("value", state),
        formatExpressionProp(
          "onChange",
          `(event) => ${toSetter(state)}(event.target.value)`,
        ),
      ];
      return controlledFieldUsage(
        ["TextAreaField"],
        "TextAreaField",
        state,
        props,
        { initial: quote(s.value ?? "") },
      );
    }
    case "note-composer": {
      const s = settings as ControlSettingsBySlug["note-composer"];
      return interactiveUsage({
        components: ["NoteComposer"],
        state: ['const [note, setNote] = useState("");'],
        jsx: `<NoteComposer
  placeholder=${quote(s.placeholder)}
  saveButtonLabel=${quote(s.saveButtonLabel)}
  showAttach={${s.showAttach}}
  showMention={${s.showMention}}
  showEmoji={${s.showEmoji}}
  value={note}
  onChange={setNote}
  onSave={(value) => {
    console.log("Saved note", value);
    setNote("");
  }}
  onAttachClick={() => console.log("Attachment")}
  onMentionClick={() => console.log("Mention")}
  onEmojiSelect={(emoji) => console.log("Emoji", emoji)}
/>`,
      });
    }
    case "rich-text-field": {
      const s = settings as ControlSettingsBySlug["rich-text-field"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatNumberProp("minHeight", s.minHeight),
        ...(s.placeholderEnabled
          ? [formatStringProp("placeholder", s.placeholder)]
          : []),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", `(html) => ${toSetter(state)}(html)`),
      ];
      return controlledFieldUsage(
        ["RichTextField"],
        "RichTextField",
        state,
        props,
        {
          initial: quote(s.value),
        },
      );
    }
    case "select": {
      const s = settings as ControlSettingsBySlug["select"];
      const state = toStateName(s.label);
      const options = s.options
        .split(",")
        .map((option) => option.trim())
        .filter(Boolean);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        `options={[${options.map((option) => quote(option)).join(", ")}]}`,
        formatExpressionProp("value", state),
        formatExpressionProp(
          "onChange",
          `(event) => ${toSetter(state)}(event.target.value)`,
        ),
      ];
      return controlledFieldUsage(
        ["SelectField"],
        "SelectField",
        state,
        props,
        {
          initial: s.value ? quote(s.value) : options[0] ? quote(options[0]) : '""',
        },
      );
    }
    case "country-picker": {
      const s = settings as ControlSettingsBySlug["country-picker"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        ...(s.placeholderEnabled
          ? [formatStringProp("placeholder", s.placeholder)]
          : []),
        formatStringProp("searchPlaceholder", s.searchPlaceholder),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", `(code) => ${toSetter(state)}(code)`),
      ];
      return controlledFieldUsage(
        ["CountryPickerField"],
        "CountryPickerField",
        state,
        props,
        {
          initial: quote(s.value),
        },
      );
    }
    case "language-picker": {
      const s = settings as ControlSettingsBySlug["language-picker"];
      const props = [
        formatStringProp("label", s.label),
        ...(s.compact ? [formatBoolProp("compact", true)] : []),
        ...(s.searchable ? [] : [formatBoolProp("searchable", false)]),
      ];
      // The host owns the locale, the locale list and the change handler, so
      // the picker renders inside the provider the page already supplies. That
      // keeps the example behaving exactly like the documentation header
      // picker, and stops it pinning itself to English inside a nested provider.
      return `${usageClientPrefix(false)}\n${importLine([
        "LanguagePicker",
      ])}\n\n// OpusI18nProvider owns the locale, the available locales and onLocaleChange.\n${formatSelfClosingElement(
        "LanguagePicker",
        props,
      )}`;
    }
    case "currency-select": {
      const s = settings as ControlSettingsBySlug["currency-select"];
      const state = toStateName(s.label);
      const props = [formatStringProp("id", id), ...fieldProps(s), ...(s.placeholderEnabled ? [formatStringProp("placeholder", s.placeholder)] : []), formatStringProp("searchPlaceholder", s.searchPlaceholder), formatExpressionProp("value", state), formatExpressionProp("onChange", `(currency) => ${toSetter(state)}(currency)`)];
      return controlledFieldUsage(["CurrencySelectField"], "CurrencySelectField", state, props, { initial: quote(s.value) });
    }
    case "date-picker":
    case "datetime-picker":
    case "month-picker":
    case "time-picker":
    case "week-picker": {
      const s = settings as ControlSettingsBySlug["date-picker"];
      const state = toStateName(s.label);
      const inputType =
        slug === "date-picker"
          ? "date"
          : slug === "datetime-picker"
            ? "datetime-local"
            : slug === "month-picker"
              ? "month"
              : slug === "time-picker"
                ? "time"
                : "week";
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        ...nativeInputUsageProps(s),
        ...(inputType !== "date" ? [formatStringProp("type", inputType)] : []),
        formatExpressionProp("value", state),
        formatExpressionProp(
          "onChange",
          `(event) => ${toSetter(state)}(event.target.value)`,
        ),
      ];
      return controlledFieldUsage(["DateField"], "DateField", state, props, {
        initial: quote(s.value),
      });
    }
    case "radio-group": {
      const s = settings as ControlSettingsBySlug["radio-group"];
      const state = toStateName(s.label);
      const groupProps = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatStringProp("name", `${id}-group`),
        formatStringProp("shape", s.shape),
        ...(s.size && s.size !== "md"
          ? [formatStringProp("size", s.size)]
          : []),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", toSetter(state)),
      ];
      const children = radioOptions
        .map((option) => {
          const radioProps = [
            formatStringProp("value", option.value),
            ...(s.optionErrorsEnabled
              ? [formatStringProp("error", s.optionError)]
              : []),
          ];
          return `  <Radio${formatOpeningProps(radioProps)}>\n    ${option.label}\n  </Radio>`;
        })
        .join("\n");
      return controlledFieldUsage(
        ["Radio", "RadioGroup"],
        "RadioGroup",
        state,
        groupProps,
        {
          children,
          initial: s.value ? quote(s.value) : quote(radioOptions[0]?.value ?? ""),
        },
      );
    }
    case "chip-input": {
      const s = settings as ControlSettingsBySlug["chip-input"];
      const state = toStateName(s.label);
      const chips = Array.isArray(s.value)
        ? s.value
        : String(s.value)
            .split(",")
            .map((entry) => entry.trim())
            .filter(Boolean);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatStringProp("variant", s.variant),
        ...(s.placeholderEnabled
          ? [formatStringProp("placeholder", s.placeholder)]
          : []),
        ...(s.disabled ? [formatBoolProp("disabled", true)] : []),
        ...(s.readOnly ? [formatBoolProp("readOnly", true)] : []),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", toSetter(state)),
      ];

      return controlledFieldUsage(["ChipInput"], "ChipInput", state, props, {
        initial: `[${chips.map((chip) => quote(chip)).join(", ")}]`,
      });
    }
    case "list-field": {
      const s = settings as ControlSettingsBySlug["list-field"];
      const state = toStateName(s.label);
      const entries = Array.isArray(s.value)
        ? s.value
        : String(s.value)
            .split("\n")
            .map((entry) => entry.trim())
            .filter(Boolean);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        ...(s.placeholderEnabled
          ? [formatStringProp("placeholder", s.placeholder)]
          : []),
        ...(s.disabled ? [formatBoolProp("disabled", true)] : []),
        ...(s.readOnly ? [formatBoolProp("readOnly", true)] : []),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", toSetter(state)),
      ];

      return controlledFieldUsage(["ListField"], "ListField", state, props, {
        initial: `[${entries.map((entry) => quote(entry)).join(", ")}]`,
      });
    }
    case "choice-chips": {
      const s = settings as ControlSettingsBySlug["choice-chips"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatExpressionProp("options", "options"),
        ...(s.selectionMode !== "multiple"
          ? [formatStringProp("selectionMode", s.selectionMode)]
          : []),
        ...(s.variant !== "soft"
          ? [formatStringProp("variant", s.variant)]
          : []),
        ...(s.disabled ? [formatBoolProp("disabled", true)] : []),
        formatExpressionProp("value", state),
        formatExpressionProp(
          "onChange",
          `(next) => ${toSetter(state)}(Array.isArray(next) ? next : [next])`,
        ),
      ];

      return `${usageClientPrefix()}
${importLine(["ChoiceChips"])}

const options = ${formatChoiceChipOptionsForUsage(s.options)};

const [${state}, ${toSetter(state)}] = useState([${s.value.map((value) => quote(value)).join(", ")}]);

<ChoiceChips${formatSelfClosing(props)}`;
    }
    case "checkbox": {
      const s = settings as ControlSettingsBySlug["checkbox"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatStringProp("shape", s.shape),
        ...(s.size && s.size !== "md"
          ? [formatStringProp("size", s.size)]
          : []),
        formatExpressionProp("checked", state),
        formatExpressionProp(
          "onChange",
          `(event) => ${toSetter(state)}(event.target.checked)`,
        ),
      ];
      return controlledFieldUsage(
        ["CheckboxField"],
        "CheckboxField",
        state,
        props,
        { initial: String(s.checked) },
      );
    }
    case "switch": {
      const s = settings as ControlSettingsBySlug["switch"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatExpressionProp("checked", state),
        formatExpressionProp(
          "onChange",
          `(event) => ${toSetter(state)}(event.target.checked)`,
        ),
      ];
      return controlledFieldUsage(
        ["SwitchField"],
        "SwitchField",
        state,
        props,
        { initial: String(s.checked) },
      );
    }
    case "range-slider": {
      const s = settings as ControlSettingsBySlug["range-slider"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatNumberProp("min", s.min),
        formatNumberProp("max", s.max),
        formatNumberProp("step", s.step),
        formatExpressionProp("value", state),
        formatExpressionProp(
          "onChange",
          `(event) => ${toSetter(state)}(Number(event.target.value))`,
        ),
      ];
      return controlledFieldUsage(["RangeField"], "RangeField", state, props, {
        initial: String(s.value ?? s.min),
      });
    }
    case "otp-input": {
      const s = settings as ControlSettingsBySlug["otp-input"];
      const state = "verificationCode";
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        ...(s.length !== 6 ? [formatNumberProp("length", s.length)] : []),
        ...(s.autoFocus ? [] : [formatBoolProp("autoFocus", false)]),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", `setVerificationCode`),
      ];
      return controlledFieldUsage(["OtpField"], "OtpField", state, props, {
        initial: JSON.stringify(s.value),
      });
    }
    case "date-range-picker": {
      const s = settings as ControlSettingsBySlug["date-range-picker"];
      const props = [
        formatStringProp("id", "date-range"),
        ...fieldProps(s, { includeSize: false }),
        formatExpressionProp("value", "range"),
        formatExpressionProp("onChange", "setRange"),
      ];
      return `${usageClientPrefix()}\n${importLine(["DateRangeField"])}\n\nconst [range, setRange] = useState(${JSON.stringify({ from: s.from, to: s.to })});\n\nreturn <DateRangeField${formatSelfClosing(props)};`;
    }
    case "combobox": {
      const s = settings as ControlSettingsBySlug["combobox"];
      const options = s.options.split(",").map((item) => item.trim()).filter(Boolean).map((item) => ({ label: item, value: item }));
      const props = [
        formatStringProp("id", "company"),
        ...fieldProps(s),
        formatExpressionProp("options", "options"),
        formatStringProp("placeholder", s.placeholder),
        formatExpressionProp("value", "value"),
        formatExpressionProp("onChange", "setValue"),
      ];
      return `${usageClientPrefix()}\n${importLine(["ComboboxField"])}\n\nconst options = ${JSON.stringify(options, null, 2)};\nconst [value, setValue] = useState(${JSON.stringify(s.value)});\n\nreturn <ComboboxField${formatSelfClosing(props)};`;
    }
    case "currency-input": {
      const s = settings as ControlSettingsBySlug["currency-input"];
      const props = [
        formatStringProp("id", "currency"),
        ...fieldProps(s, { includeSize: false }),
        formatStringProp("currency", s.currency),
        formatExpressionProp("value", "value"),
        formatExpressionProp("onChange", "setValue"),
      ];
      return `${usageClientPrefix()}\n${importLine(["CurrencyField"])}\n\nconst [value, setValue] = useState<number | null>(${s.value});\n\nreturn <CurrencyField${formatSelfClosing(props)};`;
    }
    case "masked-input": {
      const s = settings as ControlSettingsBySlug["masked-input"];
      const props = [
        formatStringProp("id", "masked"),
        ...fieldProps(s, { includeSize: false }),
        formatStringProp("mask", s.mask),
        formatStringProp("placeholder", s.placeholder),
        formatExpressionProp("value", "value"),
        formatExpressionProp("onChange", "setValue"),
      ];
      return `${usageClientPrefix()}\n${importLine(["MaskedField"])}\n\nconst [value, setValue] = useState(${JSON.stringify(s.value)});\n\nreturn <MaskedField${formatSelfClosing(props)};`;
    }
    case "multi-file-upload": {
      const s = settings as ControlSettingsBySlug["multi-file-upload"];
      const demoFiles = s.fileNames.split(",").map((item) => item.trim()).filter(Boolean);
      const initialFiles = demoFiles.map((name, index) => `{ name: ${quote(name)}, size: ${(index + 1) * 245760} }`);
      const props = [
        formatStringProp("id", "documents"),
        ...fieldProps(s, { includeSize: false }),
        formatExpressionProp("files", "files"),
        formatNumberProp("maxFiles", Math.max(1, s.maxFiles)),
        formatExpressionProp("onChange", "setFiles"),
      ];
      return `${usageClientPrefix()}\n${importLine(["MultiFileField"])}\n\nconst [files, setFiles] = useState([\n${initialFiles.map((file) => `  ${file},`).join("\n")}\n]);\n\nreturn <MultiFileField${formatSelfClosing(props)};`;
    }
    case "checkbox-group": {
      const s = settings as ControlSettingsBySlug["checkbox-group"];
      const options = s.options.split(",").map((item) => item.trim()).filter(Boolean).map((item) => ({ label: item, value: item }));
      const props = [
        formatStringProp("id", "notifications"),
        ...fieldProps(s, { includeSize: false }),
        formatExpressionProp("options", "options"),
        formatExpressionProp("value", "value"),
        formatExpressionProp("onChange", "setValue"),
      ];
      return `${usageClientPrefix()}\n${importLine(["CheckboxGroupField"])}\n\nconst options = ${JSON.stringify(options, null, 2)};\nconst [value, setValue] = useState(${JSON.stringify(s.value)});\n\nreturn <CheckboxGroupField${formatSelfClosing(props)};`;
    }
    case "form-validation-summary": {
      const s = settings as ControlSettingsBySlug["form-validation-summary"];
      return `${usageClientPrefix(false)}\n${importLine(["Form", "FormActions", "FormSection", "FormValidationSummary", "Button"])}\n\nconst errors = [{ fieldId: "email", message: "Enter a valid email address" }];\n\nreturn (\n  <Form>\n    <FormValidationSummary errors={${s.showErrors ? "errors" : "[]"}} title=${quote(s.title)} />\n    <FormSection title="Account details">Your fields</FormSection>\n    <FormActions><Button type="submit">Save</Button></FormActions>\n  </Form>\n);`;
    }
    case "number-input": {
      const s = settings as ControlSettingsBySlug["number-input"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatNumberProp("min", s.min),
        formatNumberProp("max", s.max),
        formatNumberProp("step", s.step),
        formatExpressionProp("value", state),
        formatExpressionProp(
          "onChange",
          `(event) => ${toSetter(state)}(Number(event.target.value) || 0)`,
        ),
      ];
      return controlledFieldUsage(
        ["NumberField"],
        "NumberField",
        state,
        props,
        { initial: String(s.value ?? 0) },
      );
    }
    case "file-upload": {
      const s = settings as ControlSettingsBySlug["file-upload"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        ...(s.fileName ? [formatStringProp("fileName", s.fileName)] : []),
        formatExpressionProp(
          "onChange",
          `(event) => ${toSetter(state)}(event.target.files?.[0]?.name ?? "")`,
        ),
      ];
      return controlledFieldUsage(["FileField"], "FileField", state, props);
    }
    case "image-crop-upload": {
      const s = settings as ControlSettingsBySlug["image-crop-upload"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatStringProp("uploadLabel", s.uploadLabel),
        formatStringProp("cropButtonLabel", s.cropButtonLabel),
        formatStringProp("changeButtonLabel", s.changeButtonLabel),
        formatStringProp("zoomLabel", s.zoomLabel),
        formatNumberProp("viewportSize", s.viewportSize),
        formatNumberProp("outputSize", s.outputSize),
        formatNumberProp("minZoom", s.minZoom),
        formatNumberProp("maxZoom", s.maxZoom),
        formatNumberProp("zoomStep", s.zoomStep),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", toSetter(state)),
        formatExpressionProp(
          "onCrop",
          `({ previewUrl }) => ${toSetter(state)}(previewUrl)`,
        ),
      ];
      return controlledFieldUsage(
        ["ImageCropUploadField"],
        "ImageCropUploadField",
        state,
        props,
        { initial: quote(s.value ?? "") },
      );
    }
    case "color-picker": {
      const s = settings as ControlSettingsBySlug["color-picker"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatExpressionProp("value", state),
        formatExpressionProp(
          "onChange",
          `(event) => ${toSetter(state)}(event.target.value)`,
        ),
      ];
      return controlledFieldUsage(["ColorField"], "ColorField", state, props, {
        initial: quote("#8f6cff"),
      });
    }
    case "hidden-input": {
      const s = settings as ControlSettingsBySlug["hidden-input"];
      const props = [
        formatStringProp("id", id),
        formatStringProp("label", s.label),
        formatStringProp("mode", s.mode),
        formatStringProp("labelPosition", s.labelPosition),
        formatStringProp("name", s.name),
        formatStringProp("value", s.value),
        ...(s.required ? [formatBoolProp("required", true)] : []),
        ...(s.helpEnabled ? [formatStringProp("help", s.help)] : []),
      ];
      return `${importLine(["HiddenField"])}\n\n<HiddenField${formatSelfClosing(props)}`;
    }
    case "filter-select": {
      const s = settings as ControlSettingsBySlug["filter-select"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatExpressionProp("groups", "groups"),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", toSetter(state)),
      ];
      return `${usageClientPrefix()}
${importLine(["FilterSelectField"])}

const groups = ${formatFilterSelectGroupsForUsage()};
const [${state}, ${toSetter(state)}] = useState(${formatObjectLiteral(s.value)});

<FilterSelectField${formatSelfClosing(props)}`;
    }
    case "multi-select": {
      const s = settings as ControlSettingsBySlug["multi-select"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatExpressionProp("options", "options"),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", toSetter(state)),
      ];
      return `${usageClientPrefix()}
${importLine(["MultiSelectField"])}

const options = ${formatMultiSelectOptionsForUsage(s.options)};
const [${state}, ${toSetter(state)}] = useState(${formatObjectLiteral(s.value)});

<MultiSelectField${formatSelfClosing(props)}`;
    }
    case "transfer-list": {
      const s = settings as ControlSettingsBySlug["transfer-list"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatExpressionProp("available", "available"),
        formatExpressionProp("selected", state),
        formatExpressionProp("onChange", toSetter(state)),
      ];
      return `${usageClientPrefix()}
${importLine(["TransferListField"])}

const available = ${formatTransferListAvailableForUsage(s.available)};
const [${state}, ${toSetter(state)}] = useState(${formatObjectLiteral(s.selected)});

<TransferListField${formatSelfClosing(props)}`;
    }
    case "password-strength-field": {
      const s = settings as ControlSettingsBySlug["password-strength-field"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        ...(s.showRequirements
          ? [formatBoolProp("showRequirements", true)]
          : []),
        formatExpressionProp("value", state),
        formatExpressionProp(
          "onChange",
          `(value) => ${toSetter(state)}(value)`,
        ),
      ];
      return controlledFieldUsage(
        ["PasswordStrengthField"],
        "PasswordStrengthField",
        state,
        props,
        {
          initial: quote(s.value),
        },
      );
    }
    case "rating-input": {
      const s = settings as ControlSettingsBySlug["rating-input"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatNumberProp("max", s.max),
        formatStringProp("variant", s.variant),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", toSetter(state)),
      ];
      return controlledFieldUsage(
        ["RatingField"],
        "RatingField",
        state,
        props,
        {
          initial: String(s.value),
        },
      );
    }
    case "segmented-control": {
      const s = settings as ControlSettingsBySlug["segmented-control"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatExpressionProp("options", "options"),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", toSetter(state)),
      ];
      return `${usageClientPrefix()}
${importLine(["SegmentedControlField"])}

const options = ${formatSegmentedControlOptionsForUsage(s.options)};
const [${state}, ${toSetter(state)}] = useState(${quote(s.value)});

<SegmentedControlField${formatSelfClosing(props)}`;
    }
    case "async-select": {
      const s = settings as ControlSettingsBySlug["async-select"];
      const props = [
        formatStringProp("id", "assignee"),
        ...fieldProps(s),
        formatExpressionProp("value", "person"),
        formatExpressionProp("defaultOptions", "people"),
        formatNumberProp("debounceMs", s.debounceMs),
        formatNumberProp("minQueryLength", s.minQueryLength),
        formatExpressionProp(
          "loadOptions",
          "async (query) => people.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()))",
        ),
        formatExpressionProp("onChange", "setPerson"),
      ];
      return interactiveUsage({ components: ["AsyncSelectField"], preamble: [`const people = [\n  { label: "Emma Davis", value: "emma" },\n  { label: "Michael Brown", value: "michael" },\n  { label: "Olivia Wilson", value: "olivia" },\n];`], state: [`const [person, setPerson] = useState(null);`], jsx: `<AsyncSelectField${formatSelfClosing(props)}` });
    }
    case "save-state-indicator": {
      const s = settings as ControlSettingsBySlug["save-state-indicator"];
      return interactiveUsage({ components: ["SaveStateIndicator"], state: [`const [state, setState] = useState(${quote(s.state)});`], jsx: `<SaveStateIndicator state={state} showLastSaved={${s.showLastSaved}} lastSaved="a few seconds ago" onRetry={() => setState("saving")} />` });
    }
    case "editable-data-table": {
      const s = settings as ControlSettingsBySlug["editable-data-table"];
      const seedRows = [
        ["Emma Davis", "Procurement", "Active"],
        ["Michael Brown", "Sales", "Active"],
        ["Olivia Wilson", "Operations", "Invited"],
        ["Noah Patel", "Finance", "Active"],
      ].slice(0, Math.min(Math.max(s.rowCount, 1), 4));
      const initialRows = seedRows
        .map(([name, role, status], index) => `{ id: ${quote(String(index + 1))}, values: { name: ${quote(name)}, role: ${quote(role)}, status: ${quote(status)} } }`)
        .join(", ");
      return interactiveUsage({ components: ["EditableDataTable"], preamble: [`const columns = [{ key: "name", label: "Name", editable: true }, { key: "role", label: "Role", editable: true }, { key: "status", label: "Status" }];\nconst initialRows = [${initialRows}];`], state: [`const [rows, setRows] = useState(initialRows);`], jsx: `<EditableDataTable caption="Team members" columns={columns} rows={rows} selectable={${s.selectable}} onRowsChange={setRows} onRowSave={(row) => console.log("Saved", row)} onRowDelete={(row) => console.log("Deleted", row)} onBulkAction={(action, selectedRows) => console.log(action, selectedRows)} />` });
    }
    case "bulk-action-bar": {
      const s = settings as ControlSettingsBySlug["bulk-action-bar"];
      return interactiveUsage({ components: ["BulkActionBar"], state: [`const [selectedCount, setSelectedCount] = useState(${s.selectedCount});`], jsx: `<BulkActionBar selectedCount={selectedCount} actions={[{ id: "archive", label: "Archive" }, ${s.destructiveAction ? `{ id: "delete", label: "Delete", destructive: true }` : ""}].filter(Boolean)} onAction={(action) => console.log("Bulk action", action)} onClear={() => setSelectedCount(0)} />` });
    }
    case "file-manager": {
      const s = settings as ControlSettingsBySlug["file-manager"];
      const allEntries = [
        `{ id: "contracts", name: "Contracts", type: "folder" }`,
        `{ id: "brief", name: "CRM brief.pdf", type: "file", size: "2.4 MB" }`,
        `{ id: "forecast", name: "Forecast.xlsx", type: "file", size: "680 KB" }`,
        `{ id: "brand", name: "Brand assets", type: "folder" }`,
        `{ id: "invoice", name: "Invoice 1042.pdf", type: "file", size: "148 KB" }`,
        `{ id: "notes", name: "Discovery notes.docx", type: "file", size: "92 KB" }`,
      ];
      const entries = allEntries.slice(0, Math.min(Math.max(s.entryCount, 1), allEntries.length)).join(", ");
      return interactiveUsage({ components: ["FileManager"], preamble: [`const entries = [${entries}];`], state: [], jsx: `<FileManager entries={entries} path={["Documents"]} initialView=${quote(s.view)} onOpen={(entry) => console.log("Opened", entry)} onUpload={() => console.log("Upload")} onCreateFolder={() => console.log("Create folder")} />` });
    }
    case "audit-log": {
      const s = settings as ControlSettingsBySlug["audit-log"];
      const allEntries = [
        `{ id: "1", action: "Contact updated", actor: "Emma Davis", target: "Acme Ltd", timestamp: "2 minutes ago", category: "Contacts" }`,
        `{ id: "2", action: "Export failed", actor: "System", target: "Monthly report", timestamp: "42 minutes ago", category: "System", status: "error" }`,
        `{ id: "3", action: "Deal moved", actor: "Michael Brown", target: "Acme renewal", timestamp: "1 hour ago", category: "Pipeline" }`,
        `{ id: "4", action: "User invited", actor: "Olivia Wilson", target: "Noah Patel", timestamp: "3 hours ago", category: "Team" }`,
        `{ id: "5", action: "Invoice sent", actor: "System", target: "INV-2041", timestamp: "Yesterday", category: "Billing" }`,
        `{ id: "6", action: "Permission changed", actor: "Emma Davis", target: "Sales role", timestamp: "Yesterday", category: "Security" }`,
      ];
      const entries = allEntries.slice(0, Math.min(Math.max(s.entryCount, 1), allEntries.length)).join(", ");
      return interactiveUsage({ components: ["AuditLog"], preamble: [`const entries = [${entries}];`], state: [], jsx: `<AuditLog entries={entries} onEntryClick={(entry) => console.log("Audit event", entry)} />` });
    }
    case "upload-queue": {
      const s = settings as ControlSettingsBySlug["upload-queue"];
      const allUploads = [
        `{ id: "1", name: "CRM brief.pdf", size: "2.4 MB", progress: 100, status: "complete" }`,
        `{ id: "2", name: "Brand assets.zip", size: "18 MB", progress: 68, status: "uploading" }`,
        `{ id: "3", name: "Contacts.csv", size: "1.1 MB", progress: 12, status: "error", error: "Network connection lost" }`,
        `{ id: "4", name: "Forecast.xlsx", size: "680 KB", progress: 0, status: "queued" }`,
      ];
      const uploads = allUploads.slice(0, Math.min(Math.max(s.itemCount, 0), allUploads.length)).join(", ");
      return interactiveUsage({ components: ["UploadQueue"], preamble: [`const uploads = [${uploads}];`], state: [], jsx: `<UploadQueue items={uploads} maxVisible={${s.maxVisible}} onPause={(item) => console.log("Pause", item)} onResume={(item) => console.log("Resume", item)} onRetry={(item) => console.log("Retry", item)} onRemove={(item) => console.log("Remove", item)} onClearComplete={() => console.log("Clear complete")} />` });
    }
    case "form-wizard": {
      const s = settings as ControlSettingsBySlug["form-wizard"];
      return interactiveUsage({
        components: ["FormWizard"],
        preamble: [`const steps = [
  { id: "account", label: "Account", description: "Your sign-in details", content: <p>Enter the account holder and sign-in information.</p> },
  { id: "profile", label: "Profile", description: "Personal information", content: <p>Add the profile information colleagues will see.</p> },
  { id: "preferences", label: "Preferences", description: "Notifications and defaults", optional: true, content: <p>Choose notification preferences and workspace defaults.</p> },
  { id: "review", label: "Review", description: "Confirm and submit", content: <p>Review the supplied information before completing the form.</p> },
];`],
        state: [
          `const [activeStep, setActiveStep] = useState(${s.activeStep});`,
        ],
        jsx: `<FormWizard
    activeStep={activeStep}
    allowStepNavigation={${s.allowStepNavigation}}
    orientation=${quote(s.orientation)}
    showCancel={${s.showCancel}}
    showDescriptions={${s.showDescriptions}}
    steps={steps}
    onCancel={() => console.log("Cancelled form")}
    onComplete={(step, index) => console.log("Completed form", step, index)}
    onStepChange={(step, index) => {
      setActiveStep(index);
      console.log("Opened step", step);
    }}
    onValidationError={(step, index) => console.log("Validation blocked", step, index)}
  />`,
      });
    }
    case "slider-range": {
      const s = settings as ControlSettingsBySlug["slider-range"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatNumberProp("min", s.min),
        formatNumberProp("max", s.max),
        formatNumberProp("step", s.step),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", toSetter(state)),
      ];
      return controlledFieldUsage(
        ["SliderRangeField"],
        "SliderRangeField",
        state,
        props,
        {
          initial: formatObjectLiteral(s.value),
        },
      );
    }
    case "phone-number-input": {
      const s = settings as ControlSettingsBySlug["phone-number-input"];
      const phoneState = toStateName(s.label);
      const countryState = `${phoneState}CountryCode`;
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatExpressionProp("countryCode", countryState),
        formatExpressionProp("value", phoneState),
        formatExpressionProp(
          "onChange",
          `(value) => ${toSetter(phoneState)}(value)`,
        ),
        formatExpressionProp(
          "onCountryCodeChange",
          `(code) => ${toSetter(countryState)}(code)`,
        ),
      ];
      return `${usageClientPrefix()}
${importLine(["PhoneNumberField"])}

const [${phoneState}, ${toSetter(phoneState)}] = useState(${quote(s.value)});
const [${countryState}, ${toSetter(countryState)}] = useState(${quote(s.countryCode)});

<PhoneNumberField${formatSelfClosing(props)}`;
    }
    case "tree-select": {
      const s = settings as ControlSettingsBySlug["tree-select"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatExpressionProp("nodes", "nodes"),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", toSetter(state)),
      ];
      return `${usageClientPrefix()}
${importLine(["TreeSelectField"])}

const nodes = ${formatTreeSelectNodesForUsage()};
const [${state}, ${toSetter(state)}] = useState<string | null>(${s.value ? quote(s.value) : "null"});

<TreeSelectField${formatSelfClosing(props)}`;
    }
    case "cascader": {
      const s = settings as ControlSettingsBySlug["cascader"];
      const state = toStateName(s.label);
      const props = [
        formatStringProp("id", id),
        ...fieldProps(s),
        formatExpressionProp("options", "options"),
        formatExpressionProp("value", state),
        formatExpressionProp("onChange", toSetter(state)),
      ];
      return `${usageClientPrefix()}
${importLine(["CascaderField"])}

const options = ${formatCascaderOptionsForUsage()};
const [${state}, ${toSetter(state)}] = useState(${formatObjectLiteral(s.value)});

<CascaderField${formatSelfClosing(props)}`;
    }
    case "button":
    case "submit-button":
    case "reset-button": {
      const s = settings as ControlSettingsBySlug["button"];
      const buttonType =
        slug === "submit-button"
          ? "submit"
          : slug === "reset-button"
            ? "reset"
            : "button";
      const props = [
        formatStringProp("variant", s.variant),
        formatExpressionProp("onClick", `() => console.log(${quote(`${s.label} clicked`)})`),
        ...(buttonType !== "button"
          ? [formatStringProp("type", buttonType)]
          : []),
        ...(s.size && s.size !== "md"
          ? [formatStringProp("size", s.size)]
          : []),
        ...(s.disabled ? [formatBoolProp("disabled", true)] : []),
      ];
      if (!props.length) {
        return `${importLine(["Button"])}\n\n<Button>${s.label}</Button>`;
      }
      return `${importLine(["Button"])}\n\n<Button${formatOpeningProps(props)}>\n  ${s.label}\n</Button>`;
    }
    case "theme-toggle": {
      const s = settings as ControlSettingsBySlug["theme-toggle"];
      const props = [
        formatStringProp("id", id),
        formatStringProp("label", s.label),
        formatStringProp("mode", s.mode),
        formatStringProp("labelPosition", s.labelPosition),
        formatExpressionProp("value", "theme"),
        formatExpressionProp("onChange", "setTheme"),
        ...(s.helpEnabled ? [formatStringProp("help", s.help)] : []),
      ];
      return `${usageClientPrefix()}\n${importLine(["ThemeToggleField"])}\n\nconst [theme, setTheme] = useState<"dark" | "light">(${quote(s.value)});\n\n<ThemeToggleField${formatSelfClosing(props)}`;
    }
    case "accent-color-picker": {
      const s = settings as ControlSettingsBySlug["accent-color-picker"];
      const secondary = s.secondaryValue ?? "#0284c7";
      const props = [
        formatStringProp("id", id),
        formatStringProp("label", s.label),
        formatStringProp("mode", s.mode),
        formatStringProp("labelPosition", s.labelPosition),
        formatExpressionProp("value", "accent"),
        formatExpressionProp("secondaryValue", "accentSecondary"),
        formatExpressionProp("onChange", "setAccent"),
        formatExpressionProp("onSecondaryChange", "setAccentSecondary"),
        ...(s.helpEnabled ? [formatStringProp("help", s.help)] : []),
      ];
      return `${usageClientPrefix()}\nimport { AccentColorPicker, createAccentStyle } from "opus-react";

const [accent, setAccent] = useState(${quote(s.value)});
const [accentSecondary, setAccentSecondary] = useState(${quote(secondary)});
const accentStyle = createAccentStyle(accent, accentSecondary);

return (
  <div style={accentStyle}>
${formatSelfClosingElement("AccentColorPicker", props, "    ")}
  </div>
);`;
    }
    case "colour-clouds": {
      const s = settings as ControlSettingsBySlug["colour-clouds"];
      const props = [
        formatStringProp("label", s.label || "Demo colours"),
        s.compact ? formatExpressionProp("compact", "true") : null,
        formatExpressionProp("value", "clouds"),
        formatExpressionProp("open", "open"),
        formatExpressionProp("onOpenChange", "setOpen"),
        ...(s.showReset
          ? [
              formatExpressionProp("showReset", "true"),
              formatExpressionProp(
                "onReset",
                "() => setItems(parseColourClouds(clouds).slice(0, 3))",
              ),
            ]
          : []),
      ].filter((prop): prop is string => Boolean(prop));
      const propLines = props.map((prop) => `    ${prop}`).join("\n");
      return `${usageClientPrefix()}\nimport { AccentColorPicker, ColourClouds, parseColourClouds } from "opus-react";

/** Lab demo data — not wired to app theme. */
const clouds = ${s.cloudsJson};
const [open, setOpen] = useState(${s.open ? "true" : "false"});
const [items, setItems] = useState(() => parseColourClouds(clouds).slice(0, 3));

return (
  <ColourClouds
${propLines}
  >
    {items.map((cloud, index) => (
      <AccentColorPicker
        key={cloud.id ?? index}
        label={cloud.label ?? \`Colour \${index + 1}\`}
        value={cloud.color}
        secondaryValue={cloud.secondary ?? cloud.color}
        variant="panel"
        onChange={(color) =>
          setItems((current) =>
            current.map((entry, i) => (i === index ? { ...entry, color } : entry)),
          )
        }
        onSecondaryChange={(secondary) =>
          setItems((current) =>
            current.map((entry, i) => (i === index ? { ...entry, secondary } : entry)),
          )
        }
      />
    ))}
  </ColourClouds>
);`;
    }
    case "icon-picker": {
      const s = settings as ControlSettingsBySlug["icon-picker"];
      const iconOption = getFontAwesomeIconOption(s.value);
      const props = [
        formatStringProp("id", id),
        formatStringProp("label", s.label),
        formatStringProp("mode", s.mode),
        formatStringProp("labelPosition", s.labelPosition),
        formatStringProp("value", s.value),
        formatExpressionProp("onChange", "setIcon"),
        ...(s.helpEnabled ? [formatStringProp("help", s.help)] : []),
      ];
      return `${usageClientPrefix()}\nimport { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ${iconOption.importName} } from "@fortawesome/free-solid-svg-icons";
import "@/lib/fontawesome";
import { IconPicker } from "opus-react";

const [icon, setIcon] = useState(${quote(s.value)});

return <IconPicker${formatSelfClosing(props)};`;
    }
    case "emoji-picker": {
      const s = settings as ControlSettingsBySlug["emoji-picker"];
      return interactiveUsage({
        components: ["Button", "CatalogIcon", "EmojiPicker"],
        state: [
          `const [emoji, setEmoji] = useState(${quote(s.lastSelected)});`,
          `const [open, setOpen] = useState(${s.open});`,
        ],
        jsx: `(
  <div>
    <EmojiPicker
      closeOnEscape={${s.closeOnEscape}}
      closeOnOutside={${s.closeOnOutside}}
      open={open}
      placement=${quote(s.placement)}
      searchPlaceholder=${quote(s.searchPlaceholder)}
      trigger={<Button variant="secondary"><CatalogIcon iconName="face-smile" /> Add emoji</Button>}
      onOpenChange={setOpen}
      onSelect={setEmoji}
    />
    <p>Selected: {emoji}</p>
  </div>
)`,
      });
    }
    case "tooltip": {
      const s = settings as ControlSettingsBySlug["tooltip"];
      const props = [
        formatStringProp("content", s.content),
        formatStringProp("label", `Help for ${s.demoLabel}`),
      ];
      return `${importLine(["Tooltip"])}\n\n<Tooltip${formatSelfClosing(props)}`;
    }
    case "dialog": {
      const s = settings as ControlSettingsBySlug["dialog"];
      const props = [
        formatExpressionProp("open", "dialogOpen"),
        formatStringProp("actionSet", s.actionSet),
        formatStringProp("status", s.status),
        formatStringProp("title", s.title),
        formatStringProp("description", s.description),
        ...(s.dismissOnBackdrop
          ? []
          : [formatBoolProp("dismissOnBackdrop", false)]),
        ...(s.dismissOnEscape
          ? []
          : [formatBoolProp("dismissOnEscape", false)]),
      ];
      const dialogProps = props.map((prop) => `      ${prop}`).join("\n");
      return interactiveUsage({
        components: ["Button", "Dialog"],
        state: [`const [dialogOpen, setDialogOpen] = useState(${s.open});`],
        jsx: `(
  <>
    <Button onClick={() => setDialogOpen(true)}>Open dialog</Button>
    <Dialog
${dialogProps}
      onClose={(result) => {
        setDialogOpen(false);
        console.log(result);
      }}
    />
  </>
)`,
      });
    }
    case "drawer": {
      const s = settings as ControlSettingsBySlug["drawer"];
      const props = [
        formatExpressionProp("open", "drawerOpen"),
        formatStringProp("title", s.title),
        formatStringProp("description", s.description),
        formatStringProp("side", s.side),
        ...(s.dismissOnBackdrop
          ? []
          : [formatBoolProp("dismissOnBackdrop", false)]),
        ...(s.dismissOnEscape
          ? []
          : [formatBoolProp("dismissOnEscape", false)]),
        ...(s.closeButton ? [] : [formatBoolProp("closeButton", false)]),
      ];
      const drawerProps = props.map((prop) => `      ${prop}`).join("\n");
      const children =
        s.contentType === "form"
          ? `      <TextField
        id="filter-query"
        label="Search query"
        mode="stacked"
        labelPosition="left"
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <SelectField
        id="filter-category"
        label="Category"
        mode="stacked"
        labelPosition="left"
        options={["Components", "Templates", "Tokens"]}
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      />`
          : formatJsxRichContent(s.content, "      ");
      const imports =
        s.contentType === "form"
          ? [
              "Button",
              "Drawer",
              "DrawerDefaultActions",
              "SelectField",
              "TextField",
            ]
          : ["Button", "Drawer", "DrawerDefaultActions"];
      const state =
        s.contentType === "form"
          ? [
              `const [drawerOpen, setDrawerOpen] = useState(${s.open});`,
              `const [query, setQuery] = useState("Design system");`,
              `const [category, setCategory] = useState("Components");`,
            ]
          : [`const [drawerOpen, setDrawerOpen] = useState(${s.open});`];
      return interactiveUsage({
        components: imports,
        state,
        jsx: `(
  <>
    <Button onClick={() => setDrawerOpen(true)}>Open drawer</Button>
    <Drawer
${drawerProps}
      footer={${s.footerActions ? quote("Drawer changes are applied to the current page.") : "undefined"}}
      actions={${s.footerActions ? "<DrawerDefaultActions onClose={() => setDrawerOpen(false)} />" : "undefined"}}
      onClose={() => setDrawerOpen(false)}
    >
${children}
    </Drawer>
  </>
)`,
      });
    }
    case "dropdown-menu": {
      const s = settings as ControlSettingsBySlug["dropdown-menu"];
      const items = [
        `{ id: "rename", label: "Rename"${s.showIcons ? ', icon: "✎"' : ""}, shortcut: "R" }`,
        `{ id: "pin", label: "Pinned", checked: true${s.showIcons ? ', icon: "✓"' : ""} }`,
        `{ id: "duplicate", label: "Duplicate"${s.showIcons ? ', icon: "⧉"' : ""}, shortcut: "⌘D" }`,
        ...(s.showDisabled
          ? [
              `{ id: "archive", label: "Archive", disabled: true${s.showIcons ? ', icon: "⌁"' : ""} }`,
            ]
          : []),
        ...(s.showDestructive
          ? [
              `{ id: "delete", label: "Delete", destructive: true${s.showIcons ? ', icon: "!"' : ""} }`,
            ]
          : []),
      ];
      const props = [
        formatExpressionProp("open", "menuOpen"),
        formatStringProp("placement", s.placement),
        ...(s.closeOnOutside ? [] : [formatBoolProp("closeOnOutside", false)]),
        ...(s.closeOnEscape ? [] : [formatBoolProp("closeOnEscape", false)]),
        ...(s.closeOnSelect ? [] : [formatBoolProp("closeOnSelect", false)]),
        ...(s.showPointer ? [formatBoolProp("showPointer", true)] : []),
        ...(s.showPointer ? [formatNumberProp("triggerGap", s.triggerGap)] : []),
        formatExpressionProp("items", "items"),
        formatExpressionProp(
          "trigger",
          '<Button variant="primary">Actions</Button>',
        ),
        formatExpressionProp("onOpenChange", "setMenuOpen"),
        formatExpressionProp("onSelect", "(item) => console.log(item.label)"),
      ];
      const menuProps = props.map((prop) => `  ${prop}`).join("\n");
      return interactiveUsage({
        components: ["Button", "DropdownMenu"],
        preamble: ["", "const items = [", `  ${items.join(",\n  ")},`, "];"],
        state: [`const [menuOpen, setMenuOpen] = useState(${s.open});`],
        jsx: `<DropdownMenu
${menuProps}
/>`,
      });
    }
    case "context-menu": {
      const s = settings as ControlSettingsBySlug["context-menu"];
      const items = [
        `{ id: "rename", label: "Rename"${s.showIcons ? ', icon: "✎"' : ""}, shortcut: "R" }`,
        `{ id: "pin", label: "Pinned", checked: true${s.showIcons ? ', icon: "✓"' : ""} }`,
        `{ id: "duplicate", label: "Duplicate"${s.showIcons ? ', icon: "⧉"' : ""}, shortcut: "⌘D" }`,
        ...(s.showDisabled
          ? [
              `{ id: "archive", label: "Archive", disabled: true${s.showIcons ? ', icon: "⌁"' : ""} }`,
            ]
          : []),
        ...(s.showDestructive
          ? [
              `{ id: "delete", label: "Delete", destructive: true${s.showIcons ? ', icon: "!"' : ""} }`,
            ]
          : []),
      ];
      const props = [
        ...(s.closeOnOutside ? [] : [formatBoolProp("closeOnOutside", false)]),
        ...(s.closeOnEscape ? [] : [formatBoolProp("closeOnEscape", false)]),
        ...(s.closeOnSelect ? [] : [formatBoolProp("closeOnSelect", false)]),
      ];
      const providerProps = props.map((prop) => `      ${prop}`).join("\n");
      return interactiveUsage({
        components: ["ContextMenuProvider", "ContextMenuTarget"],
        preamble: [
          "",
          "// Wrap your app layout once (theme is provided by OpusThemeProvider):",
          "// <OpusThemeProvider theme={theme}>",
          "//   <ContextMenuProvider>{children}</ContextMenuProvider>",
          "// </OpusThemeProvider>",
          "",
          "const items = [",
          `  ${items.join(",\n  ")},`,
          "];",
        ],
        state: [`const [menuOpen, setMenuOpen] = useState(${s.open});`],
        jsx: `(
  <ContextMenuProvider
    open={menuOpen}
${providerProps}
    onOpenChange={setMenuOpen}
  >
    <ContextMenuTarget
      items={items}
      label="Context menu"
      onSelect={(item) => console.log(item.label)}
    >
      <p>{${quote(s.targetLabel)}}</p>
    </ContextMenuTarget>
  </ContextMenuProvider>
)`,
      });
    }
    case "command-palette": {
      const s = settings as ControlSettingsBySlug["command-palette"];
      const items = s.showEmptyResults
        ? "[]"
        : `[
  { id: "overview", label: "Go to overview", description: "Browse the component library", group: "Navigation", shortcut: "⌘O" },
  { id: "components", label: "Open components", description: "View all registered components", group: "Navigation", shortcut: "⌘K" },
  { id: "create", label: "Create component", description: "Start a new component entry", group: "Actions", shortcut: "⌘N" },
  { id: "settings", label: "Open settings", description: "Workspace and account preferences", group: "Account" },
]`;
      const props = [
        formatExpressionProp("open", "paletteOpen"),
        formatStringProp("placeholder", s.placeholder),
        formatStringProp("emptyMessage", s.emptyMessage),
        ...(s.dismissOnBackdrop
          ? []
          : [formatBoolProp("dismissOnBackdrop", false)]),
        ...(s.dismissOnEscape
          ? []
          : [formatBoolProp("dismissOnEscape", false)]),
        ...(s.closeOnSelect ? [] : [formatBoolProp("closeOnSelect", false)]),
        ...(s.showShortcuts ? [] : [formatBoolProp("showShortcuts", false)]),
        ...(s.showDescriptions
          ? []
          : [formatBoolProp("showDescriptions", false)]),
        ...(s.showGroups ? [] : [formatBoolProp("showGroups", false)]),
        formatExpressionProp("items", "items"),
      ];
      const paletteProps = props.map((prop) => `    ${prop}`).join("\n");
      return interactiveUsage({
        components: ["Button", "CommandPalette"],
        preamble: ["", `const items = ${items};`],
        state: [`const [paletteOpen, setPaletteOpen] = useState(${s.open});`],
        jsx: `(
  <>
    <Button onClick={() => setPaletteOpen(true)}>Open command palette</Button>
    <CommandPalette
${paletteProps}
      onClose={() => setPaletteOpen(false)}
      onSelect={(item) => console.log(item.label)}
    />
  </>
)`,
      });
    }
    case "modal": {
      const s = settings as ControlSettingsBySlug["modal"];
      const props = [
        formatExpressionProp("open", "modalOpen"),
        formatStringProp("title", s.title),
        formatStringProp("description", s.description),
        formatStringProp("size", s.size),
        ...(s.dismissOnBackdrop
          ? []
          : [formatBoolProp("dismissOnBackdrop", false)]),
        ...(s.dismissOnEscape
          ? []
          : [formatBoolProp("dismissOnEscape", false)]),
        ...(s.closeButton ? [] : [formatBoolProp("closeButton", false)]),
      ];
      const modalProps = props.map((prop) => `      ${prop}`).join("\n");
      const children =
        s.contentType === "form"
          ? `      <TextField
        id="workspace-name"
        label="Workspace name"
        mode="stacked"
        labelPosition="left"
        type="text"
        value={workspaceName}
        onChange={(event) => setWorkspaceName(event.target.value)}
      />
      <SelectField
        id="workspace-plan"
        label="Plan"
        mode="stacked"
        labelPosition="left"
        options={["Starter", "Team", "Enterprise"]}
        value={plan}
        onChange={(event) => setPlan(event.target.value)}
      />`
          : formatJsxRichContent(s.content, "      ");
      const imports =
        s.contentType === "form"
          ? [
              "Button",
              "Modal",
              "ModalDefaultActions",
              "SelectField",
              "TextField",
            ]
          : ["Button", "Modal", "ModalDefaultActions"];
      const state =
        s.contentType === "form"
          ? [
              `const [modalOpen, setModalOpen] = useState(${s.open});`,
              `const [workspaceName, setWorkspaceName] = useState("Opus Design System");`,
              `const [plan, setPlan] = useState("Team");`,
            ]
          : [`const [modalOpen, setModalOpen] = useState(${s.open});`];
      return interactiveUsage({
        components: imports,
        state,
        jsx: `(
  <>
    <Button onClick={() => setModalOpen(true)}>Open modal</Button>
    <Modal
${modalProps}
      footer={${s.footerActions ? quote("Changes are only saved when you confirm.") : "undefined"}}
      actions={${s.footerActions ? "<ModalDefaultActions onClose={() => setModalOpen(false)} />" : "undefined"}}
      onClose={() => setModalOpen(false)}
    >
${children}
    </Modal>
  </>
)`,
      });
    }
    case "popover": {
      const s = settings as ControlSettingsBySlug["popover"];
      const props = [
        formatExpressionProp("open", "popoverOpen"),
        formatStringProp("title", s.title),
        formatStringProp("placement", s.placement),
        ...(s.closeOnOutside ? [] : [formatBoolProp("closeOnOutside", false)]),
        ...(s.closeOnEscape ? [] : [formatBoolProp("closeOnEscape", false)]),
        ...(s.showArrow ? [] : [formatBoolProp("showArrow", false)]),
        formatExpressionProp("onOpenChange", "setPopoverOpen"),
        formatExpressionProp(
          "trigger",
          '<Button variant="primary">Open popover</Button>',
        ),
      ];
      const popoverProps = props.map((prop) => `  ${prop}`).join("\n");
      const children =
        s.contentType === "form"
          ? `  <TextField
    id="popover-note"
    label="Note"
    mode="stacked"
    labelPosition="left"
    type="text"
    value={note}
    onChange={(event) => setNote(event.target.value)}
  />
  <SelectField
    id="popover-priority"
    label="Priority"
    mode="stacked"
    labelPosition="left"
    options={["Low", "Medium", "High"]}
    value={priority}
    onChange={(event) => setPriority(event.target.value)}
  />`
          : formatJsxRichContent(s.content, "  ");
      const imports =
        s.contentType === "form"
          ? ["Button", "Popover", "SelectField", "TextField"]
          : ["Button", "Popover"];
      const state =
        s.contentType === "form"
          ? [
              `const [popoverOpen, setPopoverOpen] = useState(${s.open});`,
              `const [note, setNote] = useState("Follow up next week");`,
              `const [priority, setPriority] = useState("Medium");`,
            ]
          : [`const [popoverOpen, setPopoverOpen] = useState(${s.open});`];
      return interactiveUsage({
        components: imports,
        state,
        jsx: `<Popover
${popoverProps}
>
${children}
</Popover>`,
      });
    }
    case "alert": {
      const s = settings as ControlSettingsBySlug["alert"];
      const props = [
        formatStringProp("status", s.status),
        formatStringProp("title", s.title),
        formatStringProp("description", s.description),
        ...(s.iconFlagged ? [] : [formatBoolProp("iconFlagged", false)]),
        ...(s.dismissible
          ? [
              formatBoolProp("dismissible", true),
              formatExpressionProp("onDismiss", "() => console.log(\"Alert dismissed\")"),
            ]
          : []),
      ];
      return `${importLine(["Alert"])}\n\n<Alert${formatSelfClosing(props)}`;
    }
    case "toast": {
      const s = settings as ControlSettingsBySlug["toast"];
      const showProps = [
        `status: ${quote(s.status)}`,
        `title: ${quote(s.title)}`,
        ...(s.descriptionEnabled
          ? [`description: ${quote(s.description)}`]
          : []),
        ...(s.dismissible ? [] : ["dismissible: false"]),
        ...(s.autoDismissEnabled ? [] : ["duration: 0"]),
      ];
      return interactiveUsage({
        components: ["Button", "ToastProvider", "useToast"],
        preamble: [
          "",
          "// In your app layout:",
          `// <ToastProvider vertical="${s.positionVertical}" horizontal="${s.positionHorizontal}">`,
          "//   {children}",
          "// </ToastProvider>",
        ],
        state: ["const toast = useToast();"],
        jsx: `<Button
  variant="primary"
  onClick={() => {
    console.log("show toast");
    toast.show({${showProps.length === 1 ? ` ${showProps[0]}` : `\n      ${showProps.join(",\n      ")},\n    `}});
  }}
>
  Show toast
</Button>`,
      });
    }
    case "cookie-consent": {
      const s = settings as ControlSettingsBySlug["cookie-consent"];
      const props = [
        formatStringProp("title", s.title),
        formatStringProp("description", s.description),
        formatStringProp("acceptLabel", s.acceptLabel),
        ...(s.showRejectButton ? [formatStringProp("rejectLabel", s.rejectLabel)] : [formatBoolProp("showRejectButton", false)]),
        ...(s.showPolicyLink ? [formatStringProp("policyHref", s.policyHref), formatStringProp("policyLabel", s.policyLabel)] : []),
        ...(s.dismissible ? [] : [formatBoolProp("dismissible", false)]),
        ...(s.placement === "bottom-right" ? [] : [formatStringProp("placement", s.placement)]),
      ];
      return `${importLine(["CookieConsent"])}\n\n<CookieConsent${formatSelfClosing(props)}`;
    }
    case "card": {
      const s = settings as ControlSettingsBySlug["card"];
      const props = [
        formatStringProp("title", s.title),
        ...(s.eyebrow ? [formatStringProp("eyebrow", s.eyebrow)] : []),
        ...(s.tone !== "default" ? [formatStringProp("tone", s.tone)] : []),
        ...(s.density !== "comfortable"
          ? [formatStringProp("density", s.density)]
          : []),
        ...(s.media ? [formatExpressionProp("media", "<div />")] : []),
        ...(s.footerActions
          ? [formatStringProp("footer", "Updated 2 minutes ago")]
          : []),
        ...(s.footerActions
          ? [
              formatExpressionProp(
                "actions",
                '<Button variant="primary" onClick={() => console.log("open card")}>Open</Button>',
              ),
            ]
          : []),
      ];
      return `${importLine(s.footerActions ? ["Button", "Card"] : ["Card"])}

<Card${formatOpeningProps(props)}>
${formatJsxRichContent(s.content)}
</Card>`;
    }
    case "kpi-card":
    case "stat-card": {
      const s = settings as ControlSettingsBySlug["stat-card"];
      const props = [
        formatStringProp("label", s.label),
        formatStringProp("value", s.value),
        formatExpressionProp(
          "icon",
          `<CatalogIcon iconName=${quote(s.icon)} />`,
        ),
        ...(s.showChange
          ? [
              formatStringProp("change", s.change),
              formatStringProp("trend", s.trend),
            ]
          : []),
        ...(s.density !== "comfortable"
          ? [formatStringProp("density", s.density)]
          : []),
      ];

      return `${wrapDashboardWidget(`<StatCard${formatSelfClosing(props)}`, ["CatalogIcon", "StatCard"], {
  width: s.width ?? "widget",
  wrap: s.wrapInContainer ?? true,
})}`;
    }
    case "sparkline": {
      const s = settings as ControlSettingsBySlug["sparkline"];
      return `const values = [18, 24, 21, 34, 29, 42, 38];

${wrapDashboardWidget(
  `<Sparkline label=${quote(s.label)} palette=${quote(s.palette)} values={values} variant="labeled" />`,
  ["Sparkline"],
  { width: s.width ?? "widget", wrap: s.wrapInContainer ?? true },
)}`;
    }
    case "progress-ring": {
      const s = settings as ControlSettingsBySlug["progress-ring"];
      return wrapDashboardWidget(
        `<ProgressRing label=${quote(s.label)} max={${s.max}} value={${s.value}} />`,
        ["ProgressRing"],
        { width: s.width ?? "widget", wrap: s.wrapInContainer ?? true },
      );
    }
    case "progress-bar": {
      const s = settings as ControlSettingsBySlug["progress-bar"];
      return wrapDashboardWidget(
        `<ProgressBar label=${quote(s.label)} max={${s.max}} value={${s.value}} />`,
        ["ProgressBar"],
        { width: s.width ?? "widget", wrap: s.wrapInContainer ?? true },
      );
    }
    case "gauge": {
      const s = settings as ControlSettingsBySlug["gauge"];
      const gaugeFooter = getGaugeFooter(s.palette);
      const footerItems = gaugeFooter.slice(0, s.footerMetricCount);
      const trackColor = getGaugeTrackColor(s.trackTone, s.palette);
      const valueColor = getGaugeValueColor(s.valueTone, s.palette);
      const props = [
        formatStringProp("title", s.title),
        formatStringProp("subtitle", s.subtitle),
        formatExpressionProp("value", String(gaugePreviewValue)),
        formatStringProp("trackColor", trackColor),
        formatStringProp("valueColor", valueColor),
        ...(s.variant !== "half"
          ? [formatStringProp("variant", s.variant)]
          : []),
        formatStringProp("change", s.change),
        formatStringProp("changeTrend", s.changeTrend),
        formatStringProp("summary", s.summary),
        ...(s.footerMetricCount > 0
          ? [formatExpressionProp("footer", "footerMetrics")]
          : []),
        ...(s.density !== "comfortable"
          ? [formatStringProp("density", s.density)]
          : []),
      ];

      if (s.footerMetricCount === 0) {
        const footerLines = gaugeFooter
          .map(
            (item) =>
              `//   { color: ${quote(item.color ?? "")}, label: ${quote(item.label)}, value: ${quote(item.value)}, trend: ${quote(item.trend ?? "up")} }`,
          )
          .join(",\n");

        return `${wrapDashboardWidget(
          `<Gauge${formatSelfClosing(props)}`,
          ["Gauge"],
          {
            width: s.width ?? "widget",
            wrap: s.wrapInContainer ?? true,
          },
        )}

// Optional footer metrics — pass any number of items, or omit entirely:
// footer={[
${footerLines},
// ]}`;
      }

      const footerBlock = footerItems
        .map(
          (item) =>
            `  { color: ${quote(item.color ?? "")}, label: ${quote(item.label)}, value: ${quote(item.value)}, trend: ${quote(item.trend ?? "up")} }`,
        )
        .join(",\n");

      return `const footerMetrics = [
${footerBlock},
];

${wrapDashboardWidget(`<Gauge${formatSelfClosing(props)}`, ["Gauge"], {
  width: s.width ?? "widget",
  wrap: s.wrapInContainer ?? true,
})}`;
    }
    case "speedometer": {
      const s = settings as ControlSettingsBySlug["speedometer"];
      return wrapDashboardWidget(
        `<Speedometer label=${quote(s.label)} max={${s.max}} value={${s.value}} />`,
        ["Speedometer"],
        { width: s.width ?? "widget", wrap: s.wrapInContainer ?? true },
      );
    }
    case "metric-tile": {
      const s = settings as ControlSettingsBySlug["metric-tile"];
      return `${wrapDashboardWidget(
  `<MetricTile icon={<CatalogIcon iconName=${quote(s.icon)} />} label=${quote(s.label)} value=${quote(s.value)}${s.showSparkline ? " sparkline={[12, 18, 16, 24, 22, 30, 28]}" : ""} />`,
  ["CatalogIcon", "MetricTile"],
  { width: s.width ?? "widget", wrap: s.wrapInContainer ?? true },
)}`;
    }
    case "map": {
      const s = settings as ControlSettingsBySlug["map"];
      return `${usageClientPrefix()}
${importLine((s.wrapInContainer ?? true) ? ["DashboardContentContainer", "Map"] : ["Map"])}

const markers = [
  { id: "birmingham", label: "Birmingham", description: "Central sales office", coordinates: [-1.8904, 52.4862], tone: "accent" },
  { id: "london", label: "London", description: "Customer success hub", coordinates: [-0.1276, 51.5072], tone: "blue" },
  { id: "manchester", label: "Manchester", description: "Northern operations", coordinates: [-2.2426, 53.4808], tone: "green" },
  { id: "bristol", label: "Bristol", description: "South West support centre", coordinates: [-2.5879, 51.4545], tone: "blue" },
  { id: "cardiff", label: "Cardiff", description: "Welsh regional office", coordinates: [-3.1791, 51.4816], tone: "warning" },
  { id: "edinburgh", label: "Edinburgh", description: "Scottish operations hub", coordinates: [-3.1883, 55.9533], tone: "accent" },
].slice(0, ${s.markerCount});

${s.wrapInContainer ?? true ? `<DashboardContentContainer width=${quote(s.width ?? "full")}>\n` : ""}<Map
  center={[${s.longitude}, ${s.latitude}]}
  zoom={${s.zoom}}
  markers={markers}
  interactive={${s.interactive}}
  showNavigation={${s.showNavigation}}
  showGeolocate={${s.showGeolocate ?? true}}
  showSearch={${s.showSearch ?? true}}
  showAttribution={${s.showAttribution}}
  showAddress={${s.showAddress ?? true}}
  showCoordinates={${(s.wrapInContainer ?? true) && (s.showCoordinates ?? true)}}
  showHotspots={${(s.wrapInContainer ?? true) && (s.showHotspots ?? true)}}
  onMarkerClick={(marker) => console.log(marker)}
/>${s.wrapInContainer ?? true ? "\n</DashboardContentContainer>" : ""}`;
    }
    case "dashboard-content-container": {
      const s =
        settings as ControlSettingsBySlug["dashboard-content-container"];
      return `${importLine(["DashboardContentContainer", "StatusIndicator"])}

<DashboardContentContainer${(s.height ?? "auto") !== "auto" ? ` height=${quote(s.height)}` : ""} paddingBottom={${s.paddingBottom ?? true}} paddingLeft={${s.paddingLeft ?? true}} paddingRight={${s.paddingRight ?? true}} paddingTop={${s.paddingTop ?? true}} title=${quote(s.title)} width=${quote(s.width ?? "widget")}>
  <StatusIndicator label="Systems healthy" status="success" />
</DashboardContentContainer>`;
    }
    case "pipeline-overview": {
      const s = settings as ControlSettingsBySlug["pipeline-overview"];
      return `const stages = ${formatPipelineStagesForUsage(s)};

${wrapDashboardWidget(
  `<PipelineOverview
  stages={stages}
  totalLabel=${quote(s.totalLabel)}
  totalValue=${quote(formatPipelineTotalValue(s))}
  period=${quote(s.period)}
  onPeriodChange={(nextPeriod) => {
    console.log("Period changed:", nextPeriod);
  }}
/>`,
  ["PipelineOverview"],
  {
    dataComponent: "pipeline-overview",
    title: s.title,
    width: s.width ?? "widget",
    wrap: s.wrapInContainer ?? true,
  },
)}`;
    }
    case "deals-over-time": {
      const s = settings as ControlSettingsBySlug["deals-over-time"];
      const data = getDealsOverTimeDemoData(s.period);
      const maxValue = Math.max(1, Number(s.maxValue) || 100);
      return `const dealsData = ${JSON.stringify(data, null, 2)};

${wrapDashboardWidget(
  `<DealsOverTime
  title=${quote(s.title)}
  data={dealsData}
  maxValue={${maxValue}}
  period=${quote(s.period)}
  palette=${quote(s.palette ?? "purple")}
  valueLabel=${quote(s.valueLabel)}
  onPeriodChange={(nextPeriod) => {
    console.log("Period changed:", nextPeriod);
  }}
/>`,
  ["DealsOverTime"],
  {
    dataComponent: "deals-over-time",
    width: s.width ?? "widget",
    wrap: s.wrapInContainer ?? true,
  },
)}`;
    }
    case "404-page": {
      return generate404PlaygroundCode();
    }
    case "403-page": {
      return generate403PlaygroundCode();
    }
    case "app-setup": {
      const s = settings as ControlSettingsBySlug["app-setup"];
      return generateAppSetupPlaygroundCode(s);
    }
    case "lab-dashboard-list-columns": {
      const s = settings as ControlSettingsBySlug["dashboard-list-columns"];
      const containerWidth = s.width === "widget" ? "widget" : "full";
      return interactiveUsage({
        components: [
          "Columns",
          "DashboardContentContainer",
          "DealsOverTime",
          "RecentActivity",
          "TopPerformingUsers",
          "UpcomingTasks",
        ],
        extraImports: [
          'import { demoUpcomingTasks } from "./upcomingTasksDemoData";',
          'import { demoRecentActivity } from "./recentActivityDemoData";',
          'import { demoTopPerformingUsers } from "./topPerformingUsersDemoData";',
        ],
        state: ["const [tasks, setTasks] = useState(demoUpcomingTasks);"],
        jsx: `<Columns direction=${quote(s.layout === "stacked" ? "column" : "row")} columns={3} gap={16}>
  <DashboardContentContainer data-component=${quote("upcoming-tasks")} width=${quote(containerWidth)}>
    <UpcomingTasks
      title=${quote(s.upcomingTasksTitle)}
      footerLabel=${quote(s.upcomingTasksFooterLabel)}
      checkboxSize=${quote(s.checkboxSize ?? "md")}
      tasks={tasks}
      onFooterClick={() => console.log(${quote(s.upcomingTasksFooterLabel)})}
      onTaskClick={(task) => console.log(task.title)}
      onTaskCompleteChange={(task, completed) => {
        setTasks((current) =>
          current.map((entry) => (entry.id === task.id ? { ...entry, completed } : entry)),
        );
        console.log(completed ? \`Completed: \${task.title}\` : \`Reopened: \${task.title}\`);
      }}
    />
  </DashboardContentContainer>
  <DashboardContentContainer data-component=${quote("recent-activity")} width=${quote(containerWidth)}>
    <RecentActivity
      title=${quote(s.recentActivityTitle)}
      footerLabel=${quote(s.recentActivityFooterLabel)}
      items={demoRecentActivity}
      onFooterClick={() => console.log(${quote(s.recentActivityFooterLabel)})}
      onItemClick={(item) => console.log(item.title)}
    />
  </DashboardContentContainer>
  <DashboardContentContainer data-component=${quote("top-performing-users")} width=${quote(containerWidth)}>
    <TopPerformingUsers
      title=${quote(s.topPerformingUsersTitle)}
      footerLabel=${quote(s.topPerformingUsersFooterLabel)}
      users={demoTopPerformingUsers}
      onFooterClick={() => console.log(${quote(s.topPerformingUsersFooterLabel)})}
      onPersonClick={(person) => console.log(person.name)}
    />
  </DashboardContentContainer>
</Columns>`,
      });
    }
    case "lab-desktop-environment": {
      const s = settings as ControlSettingsBySlug["lab-desktop-environment"];
      return generateUsageCodeContent(
        "desktop",
        s as unknown as ControlSettings,
        category,
      );
    }
    case "lab-background-blobs": {
      const s = settings as ControlSettingsBySlug["lab-background-blobs"];
      const radius = s.controlRadius ?? "standard";
      const transparency = s.transparency ?? "standard";
      const containerSize = s.containerSize ?? "xl";
      const containerPadded = s.containerPadded ?? true;
      return interactiveUsage({
        components: ["BackgroundBlobs", "Badge", "Button", "CheckboxField", "ChoiceChipsField", "ColorField", "Container", "DateField", "Grid", "Heading", "MultiSelectField", "NumberField", "OtpField", "PasswordStrengthField", "Radio", "RadioGroup", "RangeField", "RatingField", "SegmentedControlField", "SelectField", "SliderRangeField", "Stack", "SwitchField", "Text", "TextAreaField", "TextField"],
        state: [
          'const [query, setQuery] = useState("");',
          'const [selected, setSelected] = useState("All components");',
          "const [enabled, setEnabled] = useState(true);",
          "const [surfaceLight, setSurfaceLight] = useState(true);",
          'const [date, setDate] = useState("2026-09-02");',
          'const [colour, setColour] = useState("#8f6cff");',
          'const [notes, setNotes] = useState("A translucent surface keeps the content legible.");',
          "const [quantity, setQuantity] = useState(3);",
          "const [range, setRange] = useState(62);",
          "const [priceRange, setPriceRange] = useState<[number, number]>([25, 75]);",
          'const [categories, setCategories] = useState<string[]>(["Design"]);',
          'const [chips, setChips] = useState<string | string[]>(["React"]);',
          'const [layout, setLayout] = useState("Comfortable");',
          'const [priority, setPriority] = useState("Normal");',
          "const [rating, setRating] = useState(4);",
          'const [otp, setOtp] = useState("");',
          'const [password, setPassword] = useState("");',
        ],
        jsx: `

<div data-component-theme={surfaceLight ? "light" : "dark"} data-control-transparency="${transparency}">
<BackgroundBlobs placement="fixed">
  <Container padded={${containerPadded}} size="${containerSize}">
    <Stack gap={28}>
    <Heading level={2} size={300}>Background Blobs control lab</Heading>
    <Text>Test real controls over a moving colour field and compare light and dark component surfaces.</Text>
    <Badge label={surfaceLight ? "Light component surface" : "Dark component surface"} tone="info" />
    <Badge label={enabled ? "Live samples enabled" : "Live samples paused"} tone={enabled ? "success" : "neutral"} />
    <Grid columns={2} gap={16}>
    <TextField
      id="background-blobs-query"
      label="Search content"
      radius="${radius}"
      transparency="${transparency}"
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Try typing here"
      type="search"
      value={query}
    />
    <SelectField
      id="background-blobs-filter"
      label="Filter"
      radius="${radius}"
      transparency="${transparency}"
      onChange={(event) => setSelected(event.target.value)}
      options={["All components", "Forms", "Actions", "Status"]}
      value={selected}
    />
    <CheckboxField
      checked={enabled}
      id="background-blobs-enabled"
      label="Enable live samples"
      radius="${radius}"
      transparency="${transparency}"
      onChange={(event) => setEnabled(event.target.checked)}
    />
    <SwitchField
      checked={surfaceLight}
      id="background-blobs-light-surface"
      label="Light component surface"
      radius="${radius}"
      transparency="${transparency}"
      onChange={(event) => setSurfaceLight(event.target.checked)}
    />
    </Grid>
    <Grid columns={2} gap={16}>
    <TextAreaField id="background-blobs-notes" label="Notes" maxChars={120} radius="${radius}" transparency="${transparency}" value={notes} onChange={(event) => setNotes(event.target.value)} />
    <MultiSelectField id="background-blobs-categories" label="Categories" options={["Design", "Engineering", "Research", "Marketing"]} radius="${radius}" transparency="${transparency}" value={categories} onChange={setCategories} />
    <ChoiceChipsField id="background-blobs-chips" label="Tags" options={[{ label: "React", value: "React" }, { label: "CSS", value: "CSS" }, { label: "A11y", value: "A11y" }]} radius="${radius}" transparency="${transparency}" selectionMode="multiple" value={chips} onChange={setChips} />
    <SegmentedControlField id="background-blobs-layout" label="Density" options={["Compact", "Comfortable", "Spacious"]} radius="${radius}" transparency="${transparency}" value={layout} onChange={setLayout} />
    <RadioGroup id="background-blobs-priority" label="Priority" name="background-blobs-priority" radius="${radius}" transparency="${transparency}" value={priority} onChange={setPriority} orientation="horizontal">
      <Radio value="Low">Low</Radio>
      <Radio value="Normal">Normal</Radio>
      <Radio value="High">High</Radio>
    </RadioGroup>
    </Grid>
    <Grid columns={2} gap={16}>
    <NumberField id="background-blobs-quantity" label="Quantity" min={0} max={20} radius="${radius}" transparency="${transparency}" value={quantity} onChange={(event) => setQuantity(event.target.valueAsNumber)} />
    <RangeField id="background-blobs-range" label="Opacity" min={0} max={100} radius="${radius}" transparency="${transparency}" value={range} onChange={(event) => setRange(Number(event.target.value))} />
    <SliderRangeField id="background-blobs-price" label="Price range" min={0} max={100} radius="${radius}" transparency="${transparency}" value={priceRange} onChange={setPriceRange} />
    <RatingField id="background-blobs-rating" label="Rating" radius="${radius}" transparency="${transparency}" value={rating} onChange={setRating} variant="hearts" />
    </Grid>
    <Grid columns={2} gap={16}>
    <PasswordStrengthField id="background-blobs-password" label="Password" radius="${radius}" transparency="${transparency}" value={password} onChange={setPassword} />
    <OtpField id="background-blobs-otp" label="Verification code" radius="${radius}" transparency="${transparency}" value={otp} onChange={setOtp} />
    </Grid>
    <Grid columns={2} gap={16}>
    <DateField
      id="background-blobs-date"
      label="Date picker"
      radius="${radius}"
      transparency="${transparency}"
      onChange={(event) => setDate(event.target.value)}
      type="date"
      value={date}
    />
    <ColorField
      id="background-blobs-colour"
      label="Colour picker"
      radius="${radius}"
      transparency="${transparency}"
      onChange={(event) => setColour(event.target.value)}
      value={colour}
    />
    </Grid>
    <Grid minItemWidth={140}>
    <Button radius="${radius}" variant="primary">Primary action</Button>
    <Button radius="${radius}" variant="secondary">Secondary action</Button>
    <Button radius="${radius}" variant="tertiary">Tertiary action</Button>
    <Button radius="${radius}" variant="success">Success action</Button>
    <Button radius="${radius}" variant="warning">Warning action</Button>
    <Button radius="${radius}" variant="danger">Danger action</Button>
    <Button radius="${radius}" variant="info">Info action</Button>
    <Button radius="${radius}" variant="ghost">Ghost action</Button>
    <Button radius="${radius}" variant="link">Link action</Button>
    <Badge label="Neutral status" tone="neutral" />
    <Badge label="Info status" tone="info" />
    <Badge label="Success status" tone="success" />
    <Badge label="Warning status" tone="warning" />
    <Badge label="Danger status" tone="danger" />
    </Grid>
    </Stack>
  </Container>
</BackgroundBlobs>
</div>`,
      });
    }
    case "pac-man": {
      return `<PacMan title=${quote("Arcade game")} />`;
    }
    case "asteroids": {
      return `<Asteroids title=${quote("Asteroids arcade game")} />`;
    }
    case "jet-set-willy": {
      return `<JetSetWilly title=${quote("Jet Set Willy")} />`;
    }
    case "lab-contact-directory":
    case "lab-company-directory":
    case "lab-sales-pipeline":
    case "lab-task-workspace":
    case "lab-document-manager":
    case "lab-product-catalogue":
    case "lab-quotation-builder":
    case "lab-sales-order":
    case "lab-sales-invoice":
    case "lab-appointment-diary":
    case "lab-stock-control":
    case "lab-system-configuration": {
      const variant = slug.replace("lab-", "");
      return `<CrmWorkspaceLab
  variant=${quote(variant)}
  onAction={(action) => console.log(action)}
/>`;
    }
    case "lab-notification-centre": {
      const s = settings as ControlSettingsBySlug["lab-notification-centre"];
      return `<CrmWorkspaceLab
  variant=${quote("notification-centre")}
  widgetBackground={${s.showWidgetBackground ?? true}}
  onAction={(action) => console.log(action)}
/>`;
    }
    case "lab-company-details": {
      const s = settings as ControlSettingsBySlug["lab-company-details"];
      const notesBlock = s.showNotes
        ? `
  <CompanyNotesActivity
    defaultTab="${s.notesActiveTab ?? "notes"}"
    onAction={(action) => console.log(action)}
    onAddNote={(note) => console.log(note)}${s.notesTabsVariant !== "card" ? `\n    tabsVariant="${s.notesTabsVariant}"` : ""}
  />`
        : "";
      return interactiveUsage({
        components: ["CompanyDetails", "CompanyNotesActivity", "PageHeader", "Breadcrumb"],
        state: [],
        jsx: `<div style={{ display: "grid", gap: 18, width: "100%" }}>
  <PageHeader
    title="Company Details"
    breadcrumbs={
      <Breadcrumb
        separator="›"
        items={[
          { id: "companies", href: "#companies", label: "Companies" },
          { id: "current", label: "Acme Ltd" },
        ]}
      />
    }
  />
  <CompanyDetails
    showActions={${s.showActions}}
    showStatus={${s.showStatus}}${s.summaryTabsVariant !== "card" ? `\n    tabsVariant="${s.summaryTabsVariant}"` : ""}
    onAction={(action) => console.log(action)}
  />${notesBlock}
</div>`,
      });
    }
    case "lab-company-card": {
      const s = settings as ControlSettingsBySlug["lab-company-card"];
      return interactiveUsage({
        components: ["CompanyDetails", "PageHeader", "Breadcrumb"],
        state: [],
        jsx: `<div style={{ display: "grid", gap: 18, width: "100%" }}>
  <PageHeader
    title="Company Card"
    breadcrumbs={
      <Breadcrumb
        separator="›"
        items={[
          { id: "companies", href: "#companies", label: "Companies" },
          { id: "current", label: "Acme Ltd" },
        ]}
      />
    }
  />
  <CompanyDetails
    showActions={${s.showActions}}
    showStatus={${s.showStatus}}${s.summaryTabsVariant !== "card" ? `\n    tabsVariant="${s.summaryTabsVariant}"` : ""}
    onAction={(action) => console.log(action)}
  />
</div>`,
      });
    }
    case "lab-company-notes": {
      const s = settings as ControlSettingsBySlug["lab-company-notes"];
      const tabsVariantProp =
        (s.tabsVariant ?? "card") !== "card" ? `\n  tabsVariant="${s.tabsVariant}"` : "";
      const activeTabProp =
        (s.activeTab ?? "notes") !== "notes" ? `\n  defaultTab="${s.activeTab}"` : "";
      const widget = `<CompanyNotesActivity
  onAction={(action) => console.log(action)}
  onAddNote={(note) => console.log(note)}${activeTabProp}${tabsVariantProp}
/>`;
      return interactiveUsage({
        components: ["CompanyNotesActivity", "NotesActivity", "Tabs"],
        state: [],
        jsx: widget,
      });
    }
    case "lab-contact-details": {
      const s = settings as ControlSettingsBySlug["lab-contact-details"];
      const recordLabel = s.isStaffRecord ? "User" : "Contact";
      const collectionLabel = s.isStaffRecord ? "Users" : "Contacts";
      const collectionId = s.isStaffRecord ? "users" : "contacts";
      const notesBlock = s.showNotes
        ? `
  <ContactNotesActivity
    defaultTab="${s.notesActiveTab ?? "notes"}"
    onAction={(action) => console.log(action)}
    onAddNote={(note) => console.log(note)}${s.notesTabsVariant !== "card" ? `\n    tabsVariant="${s.notesTabsVariant}"` : ""}
  />`
        : "";
      return interactiveUsage({
        components: ["ContactDetails", "ContactNotesActivity", "PageHeader", "Breadcrumb"],
        state: [],
        jsx: `<div style={{ display: "grid", gap: 18, width: "100%" }}>
  <PageHeader
    title="${recordLabel} Details"
    breadcrumbs={
      <Breadcrumb
        separator="›"
        items={[
          { id: "${collectionId}", href: "#${collectionId}", label: "${collectionLabel}" },
          { id: "current", label: "Emma Winterhold-Smith" },
        ]}
      />
    }
  />
  <ContactDetails
    isStaffRecord={${s.isStaffRecord ?? false}}
    showActions={${s.showActions}}
    showStatus={${s.showStatus}}${s.summaryTabsVariant !== "card" ? `\n    tabsVariant="${s.summaryTabsVariant}"` : ""}
    onAction={(action) => console.log(action)}
    onAvatarChange={(previewUrl) => console.log(previewUrl)}
    onPasswordReset={() => console.log("reset-password")}
  />${notesBlock}
</div>`,
      });
    }
    case "lab-contact-card": {
      const s = settings as ControlSettingsBySlug["lab-contact-card"];
      const recordLabel = s.isStaffRecord ? "User" : "Contact";
      const collectionLabel = s.isStaffRecord ? "Users" : "Contacts";
      const collectionId = s.isStaffRecord ? "users" : "contacts";
      return interactiveUsage({
        components: ["ContactDetails", "PageHeader", "Breadcrumb"],
        state: [],
        jsx: `<div style={{ display: "grid", gap: 18, width: "100%" }}>
  <PageHeader
    title="${recordLabel} Card"
    breadcrumbs={
      <Breadcrumb
        separator="›"
        items={[
          { id: "${collectionId}", href: "#${collectionId}", label: "${collectionLabel}" },
          { id: "current", label: "Emma Winterhold-Smith" },
        ]}
      />
    }
  />
  <ContactDetails
    isStaffRecord={${s.isStaffRecord ?? false}}
    showActions={${s.showActions}}
    showStatus={${s.showStatus}}${s.summaryTabsVariant !== "card" ? `\n    tabsVariant="${s.summaryTabsVariant}"` : ""}
    onAction={(action) => console.log(action)}
    onAvatarChange={(previewUrl) => console.log(previewUrl)}
    onPasswordReset={() => console.log("reset-password")}
  />
</div>`,
      });
    }
    case "lab-contact-notes":
    case "lab-notes-activity": {
      const s = settings as ControlSettingsBySlug["notes-activity"];
      const tabsVariantProp =
        (s.tabsVariant ?? "card") !== "card" ? `\n  tabsVariant="${s.tabsVariant}"` : "";
      const activeTabProp =
        (s.activeTab ?? "notes") !== "notes" ? `\n  defaultTab="${s.activeTab}"` : "";
      const widget = `<ContactNotesActivity
  onAction={(action) => console.log(action)}
  onAddNote={(note) => console.log(note)}${activeTabProp}${tabsVariantProp}
/>`;
      return interactiveUsage({
        components: ["ContactNotesActivity", "NotesActivity", "Tabs"],
        state: [],
        jsx: widget,
      });
    }
    case "lab-dashboard-welcome": {
      const s = settings as ControlSettingsBySlug["lab-dashboard-welcome"];
      const greetingProp = s.greeting === "auto"
        ? ""
        : `\n      greeting=${quote(`Good ${s.greeting}`)}`;
      const widget = `<section style={{ display: "grid", gap: 24, minWidth: 0 }}>
  <div style={{ alignItems: "flex-start", display: "flex", gap: 24, justifyContent: "space-between" }}>
    <WelcomeMessage
      name=${quote(s.name)}${greetingProp}
      showWave={${s.showWave}}
      subtitle=${quote(s.subtitle)}
    />
    ${s.showDate ? `<time style={{ alignItems: "center", background: "color-mix(in srgb, var(--dashboard-section-panel, var(--opus-panel)) 88%, transparent)", border: "1px solid var(--dashboard-section-border, var(--opus-border))", borderRadius: 10, color: "var(--dashboard-section-muted, var(--opus-muted))", display: "inline-flex", fontSize: "0.84rem", fontWeight: 650, gap: 10, minHeight: 44, padding: "0 16px", whiteSpace: "nowrap" }}>
      <span style={{ display: "inline-flex", flex: "0 0 16px", fontSize: 16, height: 16, width: 16 }}>
        <CatalogIcon iconName="calendar" />
      </span>
      {new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", weekday: "long", year: "numeric" }).format(new Date())}
    </time>` : ""}
  </div>
  <Tiles items={quickActions} layout=${quote(s.tileLayout)} />
</section>`;
      return interactiveUsage({
        components: s.wrapInContainer
          ? ["CatalogIcon", "DashboardContentContainer", "Tiles", "WelcomeMessage"]
          : ["CatalogIcon", "Tiles", "WelcomeMessage"],
        afterState: [
          `const quickActions = [
  { id: "contacts", icon: "users", label: "Contact Manager", tone: "purple" },
  { id: "product-catalogues", icon: "boxes-stacked", label: "Product Catalogues", tone: "blue" },
  { id: "my-catalogue", icon: "book-open", label: "My Catalogue", tone: "purple" },
  { id: "opportunities", icon: "chart-line", label: "Sales Opportunities", tone: "blue" },
  { id: "communication", icon: "comments", label: "Communication", tone: "purple" },
  { id: "quotations", icon: "file-lines", label: "Quotations", tone: "blue" },
  { id: "sales-orders", icon: "cart-shopping", label: "Sales Orders", tone: "purple" },
  { id: "sales-invoices", icon: "file-invoice-dollar", label: "Sales Invoices", tone: "blue" },
  { id: "appointment-diary", icon: "calendar-days", label: "Appointment Diary", tone: "purple" },
  { id: "system-config", icon: "gears", label: "System Config", tone: "blue" },
  { id: "stock-control", icon: "warehouse", label: "Stock Control", tone: "purple" },
].map((item) => ({ ...item, onClick: () => console.log(item.label) }));`,
        ],
        state: [],
        jsx: s.wrapInContainer
          ? `<DashboardContentContainer data-component="dashboard-welcome" width="full">\n  ${widget.replaceAll("\n", "\n  ")}\n</DashboardContentContainer>`
          : widget,
      });
    }
    case "lab-form-submission": {
      const s = settings as ControlSettingsBySlug["lab-form-submission"];
      const fieldStatusBlock = `      <FormHeader
        actions={
          <>
            <Badge label={form.isDirty ? "Dirty" : "Pristine"} tone={form.isDirty ? "warning" : "neutral"} />
            <Badge label={form.isValid ? "Valid" : "Invalid"} tone={form.isValid ? "success" : "danger"} />
            <Badge count={form.touchedFields.length} label="Touched" tone="neutral" />
          </>
        }
        title="Form state"
      />
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
        <thead>
          <tr>
            <th style={cell}>Field</th>
            <th style={cell}>Dirty</th>
            <th style={cell}>Touched</th>
            <th style={cell}>Error</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(form.fields).map((name) => (
            <tr key={name}>
              <th style={cell}>{name}</th>
              <td style={cell}>{form.fields[name].dirty ? "Yes" : "No"}</td>
              <td style={cell}>{form.fields[name].touched ? "Yes" : "No"}</td>
              <td style={cell}>{form.fields[name].error ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
`;

      return interactiveUsage({
        components: ["Badge", "Button", "CheckboxField", "DashboardContentContainer", "Form", "FormActions", "FormHeader", "FormSection", "JsonViewer", "SelectField", "TextField", "useFormState"],
        preamble: s.showFieldStatus
          ? [
              'const cell = { padding: "6px 8px", borderBottom: "1px solid var(--opus-border)", textAlign: "left" } as const;',
            ]
          : [],
        state: [
          `const form = useFormState({
  defaults: {
    fullName: "Emma Davis",
    email: "emma.davis@acme.com",
    enquiryType: "Product demonstration",
    receiveUpdates: true,
  },
  validate: (values) => {
    const errors: Record<string, string> = {};
    if (!values.fullName.trim()) errors.fullName = "Full name is required";
    if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(values.email)) errors.email = "Enter a valid email address";
    return errors;
  },
});`,
          'const [submitted, setSubmitted] = useState({ status: "Waiting for submission" });',
          `function submitForm(event) {
  event.preventDefault();
  form.touchAll();

  if (!form.isValid) {
    setSubmitted({ status: "Blocked by validation", errors: form.errors });
    return;
  }

  setSubmitted({
    ...form.values,
    submittedAt: new Date().toISOString(),
    meta: {
      dirtyFields: form.dirtyFields,
      touchedFields: form.touchedFields,
      isDirty: form.isDirty,
    },
  });
}`,
          `function resetForm() {
  form.reset();
  setSubmitted({ status: "Waiting for submission" });
}`,
        ],
        jsx: `<div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))" }}>
  <DashboardContentContainer width="full">
    <Form noValidate onSubmit={submitForm}>
      <FormHeader description={${quote(s.subtitle)}} title={${quote(s.title)}} />
      <FormSection title="Contact details">
        <TextField {...form.register("fullName")} autoComplete="name" error={form.fields.fullName.touched ? form.fields.fullName.error : undefined} id="demo-full-name" label="Full name" required type="text" />
        <TextField {...form.register("email")} autoComplete="email" error={form.fields.email.touched ? form.fields.email.error : undefined} id="demo-email" label="Email address" required spellCheck={false} type="email" />
        <SelectField {...form.register("enquiryType")} id="demo-enquiry-type" label="Enquiry type" options={["Product demonstration", "Pricing", "Technical support"]} />
        <CheckboxField {...form.registerCheckbox("receiveUpdates")} fitContent id="demo-updates" label="Send me product updates" labelPosition="right" value="yes" />
      </FormSection>
      <FormActions>
        <Button onClick={resetForm} type="button" variant="secondary">Reset form</Button>
        <Button type="submit">${s.submitLabel}</Button>
      </FormActions>
    </Form>
  </DashboardContentContainer>
  <DashboardContentContainer width="full">
    <section aria-labelledby="submitted-json-title" style={{ display: "grid", gap: 16 }}>
${s.showFieldStatus ? fieldStatusBlock : ""}      <FormHeader title="Submitted object" titleId="submitted-json-title" />
      <JsonViewer collapsedDepth={${s.collapsedDepth}} value={submitted} />
    </section>
  </DashboardContentContainer>
</div>`,
      });
    }
    case "lab-login-form":
    case "lab-register-form":
    case "lab-otp-form":
    case "lab-passkey-login-form":
    case "lab-social-auth-form":
    case "lab-social-register-form":
    case "lab-forgot-password-form":
    case "lab-reset-password-form":
    case "lab-check-email-form":
    case "lab-email-verified-form":
    case "lab-link-expired-form":
    case "lab-change-password-form": {
      const s = settings as ControlSettingsBySlug["lab-login-form"];
      const isSocialRegister = slug === "lab-social-register-form";
      const isRegister = slug === "lab-register-form" || isSocialRegister;
      const isOtp = slug === "lab-otp-form";
      const isPasskey = slug === "lab-passkey-login-form";
      const isSocial = slug === "lab-social-auth-form" || isSocialRegister;
      const isForgot = slug === "lab-forgot-password-form";
      const isReset = slug === "lab-reset-password-form";
      const isChange = slug === "lab-change-password-form";
      const isCheckEmail = slug === "lab-check-email-form";
      const isEmailVerified = slug === "lab-email-verified-form";
      const isLinkExpired = slug === "lab-link-expired-form";
      if (isOtp) {
        return interactiveUsage({
          components: ["Button", "DashboardContentContainer", "FormHeader"],
          state: [`const [code, setCode] = useState(${quote(s.verificationCode)});`],
          jsx: `<DashboardContentContainer data-component="otp-form" width="widget">
  <form onSubmit={(event) => { event.preventDefault(); console.log("Verify code", code); }} style={{ display: "grid", gap: 16 }}>
    <img alt="Opus" src="/opus-logo.png" style={{ display: "block", height: "auto", margin: "0 auto", width: "12rem" }} />
    <FormHeader align="center" description={${quote(s.subtitle)}} title={${quote(s.title)}} />
    <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
      <legend style={{ marginBottom: 8, fontWeight: 650 }}>Six-digit verification code</legend>
      <div style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(6, minmax(0, 1fr))" }}>
        {Array.from({ length: 6 }, (_, index) => (
          <input
            aria-label={\`Digit \${index + 1} of 6\`}
            autoComplete={index === 0 ? "one-time-code" : "off"}
            inputMode="numeric"
            key={index}
            maxLength={1}
            onChange={(event) => {
              const rawDigits = event.target.value.replace(/\\D/g, "");
              const inputs = Array.from(event.currentTarget.parentElement?.querySelectorAll("input") ?? []);
              if (rawDigits.length > 1) {
                const nextCode = rawDigits.slice(0, 6);
                setCode(nextCode);
                requestAnimationFrame(() => inputs[Math.min(nextCode.length, 5)]?.focus());
                return;
              }
              const digits = code.padEnd(6, " ").split("");
              digits[index] = rawDigits.slice(-1) || " ";
              setCode(digits.join("").trimEnd());
              if (rawDigits) requestAnimationFrame(() => inputs[index + 1]?.focus());
            }}
            onKeyDown={(event) => {
              if (event.key !== "Backspace" || event.currentTarget.value) return;
              const inputs = Array.from(event.currentTarget.parentElement?.querySelectorAll("input") ?? []);
              inputs[index - 1]?.focus();
            }}
            onPaste={(event) => {
              const nextCode = event.clipboardData.getData("text").replace(/\\D/g, "").slice(0, 6);
              if (!nextCode) return;
              event.preventDefault();
              const inputs = Array.from(event.currentTarget.parentElement?.querySelectorAll("input") ?? []);
              setCode(nextCode);
              requestAnimationFrame(() => inputs[Math.min(nextCode.length, 5)]?.focus());
            }}
            pattern="[0-9]*"
            value={code[index] ?? ""}
          />
        ))}
      </div>
    </fieldset>
    <Button type="submit">${s.submitLabel}</Button>
    <Button onClick={() => console.log("Resend code")} type="button" variant="link">Resend code</Button>
  </form>
</DashboardContentContainer>`,
        });
      }
      if (isPasskey) {
        return interactiveUsage({
          components: ["Button", "CatalogIcon", "DashboardContentContainer", "FormHeader"],
          state: [],
          jsx: `<DashboardContentContainer data-component="passkey-login-form" width="widget">
  <form onSubmit={(event) => { event.preventDefault(); console.log("Start passkey sign-in"); }} style={{ display: "grid", gap: 16 }}>
    <img alt="Opus" src="/opus-logo.png" style={{ display: "block", height: "auto", margin: "0 auto", width: "12rem" }} />
    <FormHeader align="center" description={${quote(s.subtitle)}} title={${quote(s.title)}} />
    <div aria-hidden="true" style={{ alignItems: "center", background: "color-mix(in srgb, var(--opus-accent) 12%, var(--opus-input-bg))", border: "1px solid color-mix(in srgb, var(--opus-accent) 40%, var(--opus-border))", borderRadius: "50%", color: "var(--opus-accent)", display: "flex", fontSize: 36, height: 80, justifyContent: "center", margin: "4px auto", width: 80 }}>
      <CatalogIcon iconName="fingerprint" />
    </div>
    <Button type="submit">${s.submitLabel}</Button>
    <Button onClick={() => console.log("Use password")} type="button" variant="link">Use password instead</Button>
  </form>
</DashboardContentContainer>`,
        });
      }
      if (isForgot) {
        return interactiveUsage({
          components: ["Button", "DashboardContentContainer", "FormHeader", "TextField"],
          state: [`const [email, setEmail] = useState(${quote(s.email)});`],
          jsx: `<DashboardContentContainer data-component="forgot-password-form" width="widget">
  <form onSubmit={(event) => { event.preventDefault(); console.log("Send reset link", { email }); }} style={{ display: "grid", gap: 16 }}>
    <img alt="Opus" src="/opus-logo.png" style={{ display: "block", height: "auto", margin: "0 auto", width: "12rem" }} />
    <FormHeader align="center" description={${quote(s.subtitle)}} title={${quote(s.title)}} />
    <TextField id="auth-email" label="Email address" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
    <Button type="submit">${s.submitLabel}</Button>
    <Button onClick={() => console.log("Back to sign in")} type="button" variant="link">Back to sign in</Button>
  </form>
</DashboardContentContainer>`,
        });
      }
      if (isReset) {
        return interactiveUsage({
          components: ["Button", "DashboardContentContainer", "FormHeader", "TextField"],
          state: [
            `const [password, setPassword] = useState(${quote(s.password)});`,
            `const [confirmPassword, setConfirmPassword] = useState(${quote(s.confirmPassword)});`,
          ],
          jsx: `<DashboardContentContainer data-component="reset-password-form" width="widget">
  <form onSubmit={(event) => { event.preventDefault(); console.log("Update password"); }} style={{ display: "grid", gap: 16 }}>
    <img alt="Opus" src="/opus-logo.png" style={{ display: "block", height: "auto", margin: "0 auto", width: "12rem" }} />
    <FormHeader align="center" description={${quote(s.subtitle)}} title={${quote(s.title)}} />
    <TextField id="auth-password" label="New password" required type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
    <TextField id="auth-confirm-password" label="Confirm password" required type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
    <Button type="submit">${s.submitLabel}</Button>
    <Button onClick={() => console.log("Back to sign in")} type="button" variant="link">Back to sign in</Button>
  </form>
</DashboardContentContainer>`,
        });
      }
      if (isChange) {
        return interactiveUsage({
          components: ["Button", "DashboardContentContainer", "FormHeader", "TextField"],
          state: [
            `const [currentPassword, setCurrentPassword] = useState(${quote(s.currentPassword)});`,
            `const [password, setPassword] = useState(${quote(s.password)});`,
            `const [confirmPassword, setConfirmPassword] = useState(${quote(s.confirmPassword)});`,
          ],
          jsx: `<DashboardContentContainer data-component="change-password-form" width="widget">
  <form onSubmit={(event) => { event.preventDefault(); console.log("Change password"); }} style={{ display: "grid", gap: 16 }}>
    <img alt="Opus" src="/opus-logo.png" style={{ display: "block", height: "auto", margin: "0 auto", width: "12rem" }} />
    <FormHeader align="center" description={${quote(s.subtitle)}} title={${quote(s.title)}} />
    <TextField id="auth-current-password" label="Current password" required type="password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} />
    <TextField id="auth-password" label="New password" required type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
    <TextField id="auth-confirm-password" label="Confirm password" required type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
    <Button type="submit">${s.submitLabel}</Button>
    <Button onClick={() => console.log("Cancel")} type="button" variant="link">Back to sign in</Button>
  </form>
</DashboardContentContainer>`,
        });
      }
      if (isCheckEmail || isEmailVerified || isLinkExpired) {
        const dataComponent = isCheckEmail ? "check-email-form" : isEmailVerified ? "email-verified-form" : "link-expired-form";
        const iconName = isCheckEmail ? "envelope" : isEmailVerified ? "circle-check" : "triangle-exclamation";
        const secondary = isCheckEmail
          ? `<Button onClick={() => console.log("Resend email")} type="button" variant="link">Resend email</Button>`
          : isLinkExpired
            ? `<Button onClick={() => console.log("Back to sign in")} type="button" variant="link">Back to sign in</Button>`
            : "";
        return interactiveUsage({
          components: ["Button", "CatalogIcon", "DashboardContentContainer", "FormHeader"],
          state: [],
          jsx: `<DashboardContentContainer data-component="${dataComponent}" width="widget">
  <form onSubmit={(event) => { event.preventDefault(); console.log(${quote(s.submitLabel)}); }} style={{ display: "grid", gap: 16 }}>
    <img alt="Opus" src="/opus-logo.png" style={{ display: "block", height: "auto", margin: "0 auto", width: "12rem" }} />
    <FormHeader align="center" description={${quote(s.subtitle)}} title={${quote(s.title)}} />
    <div aria-hidden="true" style={{ alignItems: "center", background: "color-mix(in srgb, var(--opus-accent) 12%, var(--opus-input-bg))", border: "1px solid color-mix(in srgb, var(--opus-accent) 40%, var(--opus-border))", borderRadius: "50%", color: "var(--opus-accent)", display: "flex", fontSize: 36, height: 80, justifyContent: "center", margin: "4px auto", width: 80 }}>
      <CatalogIcon iconName="${iconName}" />
    </div>
    <Button type="submit">${s.submitLabel}</Button>
    ${secondary}
  </form>
</DashboardContentContainer>`,
        });
      }
      if (isSocial || isRegister) {
        const showRegisterFields = isRegister;
        return interactiveUsage({
          components: ["Button", "CheckboxField", "DashboardContentContainer", "FormHeader", "TextField"],
          state: [
            `const [email, setEmail] = useState(${quote(s.email)});`,
            ...(showRegisterFields ? [`const [name, setName] = useState(${quote(s.name)});`] : []),
            `const [password, setPassword] = useState(${quote(s.password)});`,
            ...(showRegisterFields ? [`const [confirmPassword, setConfirmPassword] = useState(${quote(s.confirmPassword)});`] : []),
            `const [remember, setRemember] = useState(${s.remember});`,
          ],
          jsx: `<DashboardContentContainer data-component="${isSocialRegister ? "social-register-form" : isSocial ? "social-auth-form" : isRegister ? "register-form" : "login-form"}" width="widget">
  <form onSubmit={(event) => { event.preventDefault(); console.log("${showRegisterFields ? "Create account" : "Sign in"}", { email${showRegisterFields ? ", name" : ""} }); }} style={{ display: "grid", gap: 16 }}>
    <img alt="Opus" src="/opus-logo.png" style={{ display: "block", height: "auto", margin: "0 auto", width: "12rem" }} />
    <FormHeader align="center" description={${quote(s.subtitle)}} title={${quote(s.title)}} />
    <button onClick={() => void continueWithGoogle({ mode: "${showRegisterFields ? "register" : "login"}" })} style={{ alignItems: "center", background: "#fff", border: "1px solid #747775", borderRadius: 4, color: "#1f1f1f", cursor: "pointer", display: "flex", font: "500 14px Arial, sans-serif", gap: 12, justifyContent: "center", minHeight: 44, width: "100%" }} type="button">
      <svg aria-hidden="true" height="18" viewBox="0 0 18 18" width="18"><path d="M17.64 9.205c0-.638-.057-1.252-.164-1.841H9v3.482h4.844c-.209 1.125-.843 2.078-1.797 2.716v2.258h2.909c1.702-1.567 2.684-3.874 2.684-6.615Z" fill="#4285F4"/><path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.909-2.258c-.806.54-1.835.859-3.047.859-2.344 0-4.329-1.585-5.037-3.711H.956v2.333C2.437 15.983 5.482 18 9 18Z" fill="#34A853"/><path d="M3.963 10.71A5.423 5.423 0 0 1 3.68 9c0-.593.103-1.17.283-1.71V4.957H.956A9.002 9.002 0 0 0 0 9c0 1.451.347 2.827.956 4.043l3.007-2.333Z" fill="#FBBC05"/><path d="M9 3.579c1.321 0 2.508.454 3.44 1.346l2.582-2.581C13.464.892 11.426 0 9 0 5.482 0 2.437 2.017.956 4.957L3.963 7.29C4.67 5.164 6.656 3.579 9 3.579Z" fill="#EA4335"/></svg>
      Continue with Google
    </button>
    <button onClick={() => void continueWithApple({ mode: "${showRegisterFields ? "register" : "login"}" })} style={{ alignItems: "center", background: "#000", border: "1px solid #000", borderRadius: 4, color: "#fff", cursor: "pointer", display: "flex", font: "500 15px -apple-system, BlinkMacSystemFont, sans-serif", gap: 12, justifyContent: "center", minHeight: 44, width: "100%" }} type="button">
      <svg aria-hidden="true" height="19" viewBox="0 0 384 512" width="15"><path d="M319.1 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7-55.8.9-115.1 44.5-115.1 133.2 0 26.2 4.8 53.3 14.4 81.2 12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zM262.5 104.5c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" fill="currentColor"/></svg>
      Continue with Apple
    </button>
    <div role="separator" style={{ color: "var(--opus-muted)", textAlign: "center" }}>or continue with email</div>
    ${showRegisterFields ? '<TextField id="auth-name" label="Full name" required type="text" value={name} onChange={(event) => setName(event.target.value)} />' : ""}
    <TextField id="auth-email" label="Email address" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
    <TextField id="auth-password" label="Password" required type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
    ${showRegisterFields ? '<TextField id="auth-confirm-password" label="Confirm password" required type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />' : ""}
    <CheckboxField checked={remember} fitContent id="auth-consent" label="${showRegisterFields ? "I agree to the terms" : "Remember me"}" labelPosition="right" onChange={(event) => setRemember(event.target.checked)} />
    <Button type="submit">${s.submitLabel}</Button>
    <Button onClick={() => console.log("${showRegisterFields ? "Sign in" : "Create account"}")} type="button" variant="link">${showRegisterFields ? "Sign in" : "Create an account"}</Button>
  </form>
</DashboardContentContainer>`,
        });
      }
      return interactiveUsage({
        components: ["Button", "CheckboxField", "DashboardContentContainer", "FormHeader", "TextField"],
        state: [
          `const [email, setEmail] = useState(${quote(s.email)});`,
          `const [password, setPassword] = useState(${quote(s.password)});`,
          `const [remember, setRemember] = useState(${s.remember});`,
        ],
        jsx: `<DashboardContentContainer data-component="login-form" width="widget">
  <form onSubmit={(event) => { event.preventDefault(); console.log("Sign in", { email }); }} style={{ display: "grid", gap: 16 }}>
    <img alt="Opus" src="/opus-logo.png" style={{ display: "block", height: "auto", margin: "0 auto", width: "12rem" }} />
    <FormHeader align="center" description={${quote(s.subtitle)}} title={${quote(s.title)}} />
    <TextField id="auth-email" label="Email address" required type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
    <TextField id="auth-password" label="Password" required type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
    <div style={{ alignItems: "center", display: "flex", justifyContent: "space-between", gap: 12 }}>
      <CheckboxField checked={remember} fitContent id="auth-consent" label="Remember me" labelPosition="right" onChange={(event) => setRemember(event.target.checked)} />
      <Button onClick={() => console.log("Forgot password")} type="button" variant="link">Forgot password?</Button>
    </div>
    <Button type="submit">${s.submitLabel}</Button>
    <Button onClick={() => console.log("Create an account")} type="button" variant="link">Create an account</Button>
  </form>
</DashboardContentContainer>`,
      });
    }
    case "lab-test-layout": {
      const s = settings as ControlSettingsBySlug["lab-test-layout"];
      return interactiveUsage({
        components: [
          "ApplicationFooter",
          "ApplicationHeader",
          "CatalogIcon",
          "CustomScrollbar",
          "DashboardContentContainer",
          "DealsOverTime",
          "Icon",
          "NotesActivity",
          "PipelineOverview",
          "RecentActivity",
          "Sidebar",
          "StatTiles",
          "TopPerformingUsers",
          "ThreePaneLayout",
          "Tiles",
          "Tooltip",
          "UpcomingTasks",
          "WelcomeMessage",
        ],
        preamble: [
          `const menu = ${JSON.stringify(testLayoutMenu, null, 2)};`,
          `const activity = ${JSON.stringify(demoNotesActivity, null, 2)};`,
          `const homeTiles = [
  { id: "contacts", icon: "users", label: "Contact Manager", tone: "purple" },
  { id: "product-catalogues", icon: "boxes-stacked", label: "Product Catalogues", tone: "blue" },
  { id: "my-catalogue", icon: "book-open", label: "My Catalogue", tone: "purple" },
  { id: "opportunities", icon: "chart-line", label: "Sales Opportunities", tone: "blue" },
  { id: "communication", icon: "comments", label: "Communication", tone: "purple" },
  { id: "quotations", icon: "file-lines", label: "Quotations", tone: "blue" },
  { id: "sales-orders", icon: "cart-shopping", label: "Sales Orders", tone: "purple" },
  { id: "sales-invoices", icon: "file-invoice-dollar", label: "Sales Invoices", tone: "blue" },
  { id: "appointment-diary", icon: "calendar-days", label: "Appointment Diary", tone: "purple" },
  { id: "system-config", icon: "gears", label: "System Config", tone: "blue" },
  { id: "stock-control", icon: "warehouse", label: "Stock Control", tone: "purple" },
];`,
          `const pipelineStages = ${JSON.stringify(demoPipelineStages, null, 2)};`,
          `const dealsData = ${JSON.stringify(getDealsOverTimeDemoData("This Year"), null, 2)};`,
          `const upcomingTasks = ${JSON.stringify(demoUpcomingTasks, null, 2)};`,
          `const recentActivity = ${JSON.stringify(demoRecentActivity, null, 2)};`,
          `const topPerformers = ${JSON.stringify(demoTopPerformingUsers, null, 2)};`,
          `const homeStats = [
  { id: "total-contacts", label: "Total Contacts", value: "2,543", icon: "user", tone: "blue", trend: "up", trendValue: "12.5%", comparison: "vs last 30 days" },
  { id: "open-deals", label: "Open Deals", value: "127", icon: "sack-dollar", tone: "blue", trend: "up", trendValue: "8.2%", comparison: "vs last 30 days" },
  { id: "pipeline-value", label: "Pipeline Value", value: "£2.48M", icon: "chart-line", tone: "blue", trend: "up", trendValue: "15.3%", comparison: "vs last 30 days" },
  { id: "tasks-due", label: "Tasks Due Today", value: "18", icon: "list-check", tone: "blue", trend: "up", trendTone: "warning", trendValue: "3", comparison: "vs yesterday" },
  { id: "won-deals", label: "Won Deals (30d)", value: "23", icon: "trophy", tone: "blue", trend: "up", trendValue: "27.8%", comparison: "vs last 30 days" },
  { id: "conversion-rate", label: "Conversion Rate", value: "18.6%", icon: "chart-pie", tone: "blue", trend: "up", trendValue: "2.4%", comparison: "vs last 30 days" },
];`,
        ],
        state: [
          "const [sidebarCollapsed, setSidebarCollapsed] = useState(false);",
          "const [rightCollapsed, setRightCollapsed] = useState(false);",
          'const [rightTab, setRightTab] = useState("notes");',
          'const [headerSearch, setHeaderSearch] = useState("");',
          'const [workspaceLabel, setWorkspaceLabel] = useState("CRM");',
          'const [dashboardPeriod, setDashboardPeriod] = useState("This Year");',
          "const [dashboardTasks, setDashboardTasks] = useState(upcomingTasks);",
        ],
        jsx: `<div style={{ display: "grid", gridTemplateRows: "auto minmax(0, 1fr) auto", height: "100%" }}>
  <ApplicationHeader
    actions={[
      { id: "notifications", iconName: "bell", label: "Notifications", count: 8 },
      { id: "messages", iconName: "envelope", label: "Messages", count: 3 },
      { id: "calendar", iconName: "calendar", label: "Calendar", group: "utility" },
    ]}
    createItems={[
      { id: "company", label: "Add Company", iconName: "building", onSelect: () => console.log("Add Company") },
      { id: "contact", label: "Add Contact", iconName: "user-plus", onSelect: () => console.log("Add Contact") },
      { id: "task", label: "Add Task", iconName: "list-check", onSelect: () => console.log("Add Task") },
    ]}
    connected
    onSearchChange={setHeaderSearch}
    profile={{ name: "Carl Fearby", role: "Administrator", src: "/user-profile-carl.png" }}
    searchValue={headerSearch}
  />
  <ThreePaneLayout
    defaultLeftWidth={${s.defaultLeftWidth}}
    defaultRightWidth={${s.defaultRightWidth}}
    handleBackground="none"
    handleBorderRadius={${s.handleBorderRadius ?? 12}}
    handleHeight=${quote(s.handleHeight)}
    handleMarginBlock={${s.handleMarginBlock ?? 12}}
    leftCollapsed={sidebarCollapsed}
    minLeftWidth={${s.minLeftWidth === 180 ? 120 : s.minLeftWidth}}
    onLeftCollapsedChange={setSidebarCollapsed}
    onRightCollapsedChange={setRightCollapsed}
    minRightWidth={${Math.max(s.minRightWidth, 220)}}
    persist={${s.persist}}
    storageKey="crm-test-layout"
    rightCollapsed={rightCollapsed}
    style={{ height: "calc(100% - 8px)", minHeight: 0, marginTop: 8 }}
    left={
      <DashboardContentContainer data-component="sidebar" height="full" paddingLeft={false} paddingRight={false} width="full">
        <Sidebar
          collapsed={sidebarCollapsed}
          defaultActiveItem="dashboard"
          footer={
            <button
              aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setSidebarCollapsed((current) => !current)}
              style={{ alignItems: "center", background: "transparent", border: 0, color: "inherit", display: "flex", gap: 8, height: 32, justifyContent: sidebarCollapsed ? "center" : "flex-start", padding: "0 8px", width: "100%" }}
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              type="button"
            >
              <Icon name={sidebarCollapsed ? "indent" : "outdent"} size="sm" />
              {sidebarCollapsed ? null : <span>Collapse</span>}
            </button>
          }
          footerPaddingLeft
          footerPaddingRight
          menu={menu}
          onSelect={(item) => setWorkspaceLabel(String(item.label))}
          paddingLeft
          paddingRight
          persistState={${s.persist}}
          renderIcon={(name) => <CatalogIcon iconName={name} />}
          storageKey="crm-test-layout-menu"
        />
      </DashboardContentContainer>
    }
    right={
      <DashboardContentContainer data-component="notes-activity" height="full" width="full">
        <div style={{ display: "grid", gridTemplateRows: "minmax(0, 1fr) auto", height: "100%", minHeight: 0, overflow: "hidden" }}>
          {rightCollapsed ? (
            <nav aria-label="Notes and activity shortcuts" style={{ alignItems: "center", display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
              {[
                { icon: "note-sticky", label: "Notes", tab: "notes" },
                { icon: "clock-rotate-left", label: "Activity", tab: "activity" },
              ].map((item) => (
                <Tooltip content={item.label} key={item.tab} placement="left">
                  <button
                    aria-label={\`Open \${item.label}\`}
                    onClick={() => { setRightTab(item.tab); setRightCollapsed(false); }}
                    style={{ alignItems: "center", background: "transparent", border: "1px solid transparent", borderRadius: 8, color: "inherit", display: "inline-flex", height: 32, justifyContent: "center", padding: 0, width: 32 }}
                    type="button"
                  >
                    <Icon name={item.icon} size="sm" />
                  </button>
                </Tooltip>
              ))}
            </nav>
          ) : (
            <NotesActivity
              activeTab={rightTab}
              items={activity}
              notesFooterLabel="View all notes"
              activityFooterLabel="View all activities"
              onTabChange={setRightTab}
              saveButtonLabel="Save"
            />
          )}
          <button
            aria-label={rightCollapsed ? "Expand notes and activity" : "Collapse notes and activity"}
            onClick={() => setRightCollapsed((current) => !current)}
            style={{ alignItems: "center", background: "transparent", border: 0, borderTop: "1px solid var(--opus-border)", color: "inherit", display: "flex", flexShrink: 0, gap: 8, height: 40, justifyContent: rightCollapsed ? "center" : "flex-end", margin: rightCollapsed ? "0 auto" : 0, padding: rightCollapsed ? 0 : "8px 8px 0", width: rightCollapsed ? 28 : "100%" }}
            type="button"
          >
            <Icon name={rightCollapsed ? "outdent" : "indent"} size="sm" />
            {rightCollapsed ? null : <span>Collapse</span>}
          </button>
        </div>
      </DashboardContentContainer>
    }
  >
    <DashboardContentContainer data-component="crm-workspace" height="full" paddingBottom={false} paddingLeft={false} paddingRight={false} paddingTop={false} width="full">
      <CustomScrollbar label="CRM workspace content" orientation="vertical" trackInset={${s.workspaceScrollbarInset ?? -1}}>
      <div style={{ minHeight: "100%", padding: "14px 16px 12px" }}>
      {workspaceLabel === "CRM" || workspaceLabel === "Dashboard" ? (
        <main>
          <div style={{ alignItems: "start", display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
            <WelcomeMessage name="Carl" subtitle="Here’s what’s happening with your CRM today." />
            <time style={{ alignItems: "center", background: "color-mix(in srgb, var(--dashboard-section-panel, var(--opus-panel)) 88%, transparent)", border: "1px solid var(--dashboard-section-border, var(--opus-border))", borderRadius: 10, color: "var(--dashboard-section-muted, var(--opus-muted))", display: "inline-flex", fontSize: "0.84rem", fontWeight: 650, gap: 10, minHeight: 44, padding: "0 16px", whiteSpace: "nowrap" }}>
              <span style={{ display: "inline-flex", flex: "0 0 16px", fontSize: 16, height: 16, width: 16 }}>
                <CatalogIcon iconName="calendar" />
              </span>
              {new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", weekday: "long", year: "numeric" }).format(new Date())}
            </time>
          </div>
          <Tiles
            items={homeTiles.map((item) => ({ ...item, onClick: () => console.log(item.label) }))}
            layout="fill"
          />
          <div style={{ marginTop: 18, padding: 12, border: "1px solid var(--opus-border)", borderRadius: 14 }}>
            <StatTiles items={homeStats} layout="fill" />
          </div>
          <section aria-label="CRM charts" style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", marginTop: 18 }}>
            <DashboardContentContainer data-component="pipeline-overview" title="Pipeline Overview" width="full">
              <PipelineOverview
                period="This Month"
                stages={pipelineStages}
                totalLabel="Total Pipeline Value"
                totalValue="£2,480,000"
              />
            </DashboardContentContainer>
            <DashboardContentContainer data-component="deals-over-time" width="full">
              <DealsOverTime
                data={dealsData}
                onPeriodChange={setDashboardPeriod}
                period={dashboardPeriod}
              />
            </DashboardContentContainer>
          </section>
          <section aria-label="CRM dashboard lists" style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginTop: 18 }}>
            <DashboardContentContainer data-component="upcoming-tasks" width="full">
              <UpcomingTasks
                onTaskCompleteChange={(task, completed) => setDashboardTasks((current) => current.map((entry) => entry.id === task.id ? { ...entry, completed } : entry))}
                tasks={dashboardTasks}
              />
            </DashboardContentContainer>
            <DashboardContentContainer data-component="recent-activity" width="full">
              <RecentActivity items={recentActivity} />
            </DashboardContentContainer>
            <DashboardContentContainer data-component="top-performing-users" width="full">
              <TopPerformingUsers title="Top Performing Users" users={topPerformers} />
            </DashboardContentContainer>
          </section>
        </main>
      ) : (
        <main>
          <p style={{ color: "var(--opus-accent)", fontWeight: 700 }}>{workspaceLabel} workspace</p>
          <h2>{workspaceLabel}</h2>
          <p>The centre workspace remains fluid between both resizable panes.</p>
        </main>
      )}
      </div>
      </CustomScrollbar>
    </DashboardContentContainer>
  </ThreePaneLayout>
  <div style={{ marginTop: 8 }}>
    <ApplicationFooter
      actions={[
        { id: "help", iconName: "circle-question", label: "Help", onSelect: () => console.log("Help") },
        { id: "guide", iconName: "book-open", label: "User guide", onSelect: () => console.log("User guide") },
        { id: "settings", iconName: "gear", label: "Settings", onSelect: () => console.log("Settings") },
      ]}
      productName="CRM"
      version="v1.0.0"
    />
  </div>
</div>`,
      });
    }
    case "upcoming-tasks": {
      const s = settings as ControlSettingsBySlug["upcoming-tasks"];
      const wrap = s.wrapInContainer ?? true;
      const widget = `<UpcomingTasks
  title=${quote(s.title)}
  footerLabel=${quote(s.footerLabel)}
  checkboxSize=${quote(s.checkboxSize ?? "md")}
  tasks={tasks}
  onFooterClick={() => console.log(${quote(s.footerLabel)})}
  onTaskClick={(task) => console.log(task.title)}
  onTaskCompleteChange={(task, completed) => {
    setTasks((current) =>
      current.map((entry) => (entry.id === task.id ? { ...entry, completed } : entry)),
    );
    console.log(completed ? \`Completed: \${task.title}\` : \`Reopened: \${task.title}\`);
  }}
/>`;
      return interactiveUsage({
        components: wrap
          ? ["DashboardContentContainer", "UpcomingTasks"]
          : ["UpcomingTasks"],
        preamble: [
          `const initialTasks = ${JSON.stringify(demoUpcomingTasks, null, 2)};`,
        ],
        state: ["const [tasks, setTasks] = useState(initialTasks);"],
        jsx: maybeWrapDashboardContent(widget, {
          dataComponent: "upcoming-tasks",
          width: s.width ?? "widget",
          wrap,
        }),
      });
    }
    case "recent-activity": {
      const s = settings as ControlSettingsBySlug["recent-activity"];
      const wrap = s.wrapInContainer ?? true;
      const widget = `<RecentActivity
  title=${quote(s.title)}
  footerLabel=${quote(s.footerLabel)}
  items={activity}
  onFooterClick={() => console.log(${quote(s.footerLabel)})}
  onItemClick={(item) => console.log(item.title)}
/>`;
      return interactiveUsage({
        components: wrap
          ? ["DashboardContentContainer", "RecentActivity"]
          : ["RecentActivity"],
        preamble: [
          `const activity = ${JSON.stringify(demoRecentActivity, null, 2)};`,
        ],
        state: [],
        jsx: maybeWrapDashboardContent(widget, {
          dataComponent: "recent-activity",
          width: s.width ?? "widget",
          wrap,
        }),
      });
    }
    case "top-performing-users": {
      const s = settings as ControlSettingsBySlug["top-performing-users"];
      const wrap = s.wrapInContainer ?? true;
      const widget = `<TopPerformingUsers
  title=${quote(s.title)}
  footerLabel=${quote(s.footerLabel)}
  users={users}
  onFooterClick={() => console.log(${quote(s.footerLabel)})}
  onPersonClick={(person) => console.log(person.name)}
/>`;
      return interactiveUsage({
        components: wrap
          ? ["DashboardContentContainer", "TopPerformingUsers"]
          : ["TopPerformingUsers"],
        preamble: [
          `const users = ${JSON.stringify(demoTopPerformingUsers, null, 2)};`,
        ],
        state: [],
        jsx: maybeWrapDashboardContent(widget, {
          dataComponent: "top-performing-users",
          width: s.width ?? "widget",
          wrap,
        }),
      });
    }
    case "user-profile":
    case "lab-user-profile": {
      const s = settings as ControlSettingsBySlug["user-profile"];
      const menuItems = parseUserProfileMenuItems(s.menuItemsJson);
      const fieldId = "profile-photo-upload";
      const widgetProps = [
        formatStringProp("name", s.name),
        formatStringProp("role", s.role),
        formatStringProp("avatarSize", s.avatarSize),
        formatExpressionProp("src", "photo"),
        formatExpressionProp("menuItems", "menuItems"),
        ...(s.photoUploadEnabled
          ? [formatExpressionProp("onAvatarClick", "openPhotoUpload")]
          : []),
      ];
      const afterState = formatUserProfileUsageAfterState(
        menuItems,
        s.photoUploadEnabled,
        s.photoUploadMenuItemId,
      );
      const propsBlock = widgetProps.map((prop) => `  ${prop}`).join("\n");
      const photoUploadState = s.photoUploadEnabled
        ? "const [photoUploadOpen, setPhotoUploadOpen] = useState(false);"
        : "";
      const state = [
        `const [photo, setPhoto] = useState(${s.srcEnabled && s.src ? quote(s.src) : '""'});`,
        photoUploadState,
      ].filter(Boolean);
      const modalBlock = s.photoUploadEnabled
        ? formatUserProfilePhotoUploadModalUsage(fieldId, {
            changeButtonLabel: s.photoUploadChangeButtonLabel,
            cropButtonLabel: s.photoUploadCropButtonLabel,
            description: s.photoUploadDescription,
            label: s.photoUploadLabel,
            maxZoom: s.photoUploadMaxZoom,
            minZoom: s.photoUploadMinZoom,
            outputSize: s.photoUploadOutputSize,
            title: s.photoUploadTitle,
            uploadLabel: s.photoUploadUploadLabel,
            viewportSize: s.photoUploadViewportSize,
            zoomLabel: s.photoUploadZoomLabel,
            zoomStep: s.photoUploadZoomStep,
          })
        : "";
      const widgetBlock = `<UserProfileWidget
${propsBlock}
/>`;
      const indentContainerChild = (block: string) =>
        block
          .split("\n")
          .map((line) => (line ? `  ${line}` : line))
          .join("\n");
      const fragmentContent = s.photoUploadEnabled
        ? `<>
  ${widgetBlock}
  ${modalBlock}
</>`
        : widgetBlock;
      const returnContent = s.photoUploadEnabled
        ? `(\n  ${fragmentContent}\n)`
        : widgetBlock;
      const wrapped = s.wrapInContainer ?? true;
      const containerContent = s.photoUploadEnabled
        ? `${indentContainerChild(widgetBlock)}\n${indentContainerChild(modalBlock)}`
        : indentContainerChild(widgetBlock);
      const components = s.photoUploadEnabled
        ? wrapped
          ? [
              "DashboardContentContainer",
              "UserProfileWidget",
              "ProfilePhotoUploadModal",
            ]
          : ["UserProfileWidget", "ProfilePhotoUploadModal"]
        : wrapped
          ? ["DashboardContentContainer", "UserProfileWidget"]
          : ["UserProfileWidget"];

      if (wrapped) {
        return interactiveUsage({
          afterState,
          components,
          state,
          jsx: `<DashboardContentContainer data-component=${quote("user-profile")} width=${quote(s.width ?? "widget")}>
${containerContent}
</DashboardContentContainer>`,
        });
      }

      return interactiveUsage({
        afterState,
        components,
        state,
        jsx: returnContent,
      });
    }
    case "profile-photo-upload": {
      const s = settings as ControlSettingsBySlug["profile-photo-upload"];
      const wrap = s.wrapInContainer ?? true;
      const widget = `<ImageCropUploadWidget
  title=${quote(s.title)}
  label=${quote(s.label)}
  uploadLabel=${quote(s.uploadLabel)}
  cropButtonLabel=${quote(s.cropButtonLabel)}
  changeButtonLabel=${quote(s.changeButtonLabel)}
  zoomLabel=${quote(s.zoomLabel)}
  viewportSize={${s.viewportSize}}
  outputSize={${s.outputSize}}
  minZoom={${s.minZoom}}
  maxZoom={${s.maxZoom}}
  zoomStep={${s.zoomStep}}
  value={photo}
  onChange={setPhoto}
  onCrop={({ previewUrl }) => {
    setPhoto(previewUrl);
    console.log("Photo cropped");
  }}
/>`;

      return interactiveUsage({
        components: wrap
          ? ["DashboardContentContainer", "ImageCropUploadWidget"]
          : ["ImageCropUploadWidget"],
        state: [`const [photo, setPhoto] = useState(${quote(s.value ?? "")});`],
        jsx: maybeWrapDashboardContent(widget, {
          dataComponent: "profile-photo-upload",
          width: s.width ?? "widget",
          wrap,
        }),
      });
    }
    case "status-indicator": {
      const s = settings as ControlSettingsBySlug["status-indicator"];
      return wrapDashboardWidget(
        `<StatusIndicator label=${quote(s.label)} status=${quote(s.status)} />`,
        ["StatusIndicator"],
        { width: s.width ?? "widget", wrap: s.wrapInContainer ?? true },
      );
    }
    case "trend-badge": {
      const s = settings as ControlSettingsBySlug["trend-badge"];
      return wrapDashboardWidget(
        `<TrendBadge direction=${quote(s.direction)} value=${quote(s.value)} />`,
        ["TrendBadge"],
        { width: s.width ?? "widget", wrap: s.wrapInContainer ?? true },
      );
    }
    case "panel": {
      const s = settings as ControlSettingsBySlug["panel"];
      const props = [
        formatStringProp("title", s.title),
        formatStringProp("description", s.description),
        ...(s.tone !== "default" ? [formatStringProp("tone", s.tone)] : []),
        ...(s.density !== "comfortable"
          ? [formatStringProp("density", s.density)]
          : []),
        ...(s.divided ? [] : [formatBoolProp("divided", false)]),
        ...(s.bordered ? [] : [formatBoolProp("bordered", false)]),
        formatStringProp("footer", s.footer),
      ];
      return `${importLine(["Panel"])}

<Panel${formatOpeningProps(props)}>
${formatJsxRichContent(s.content)}
</Panel>`;
    }
    case "section": {
      const s = settings as ControlSettingsBySlug["section"];
      const config = getSectionLayoutConfigFromSettings(s);
      const slots = getSectionDemoSlots(s);
      const sidebarSlot = slots.find((slot) => slot.role === "sidebar");
      const contentSlots = slots.filter((slot) => slot.role === "content");
      const sectionProps = [
        formatStringProp("title", s.title),
        formatStringProp("description", s.description),
        ...(s.gap !== "md" ? [formatStringProp("gap", s.gap)] : []),
      ];
      const rowProps = [
        ...(s.sidebar !== "none"
          ? [formatStringProp("sidebar", s.sidebar)]
          : []),
        ...(s.columns !== 1 ? [formatNumberProp("columns", s.columns)] : []),
        ...(s.gap !== "md" ? [formatStringProp("gap", s.gap)] : []),
        ...(s.stackBelow !== "mobile"
          ? [formatStringProp("stackBelow", s.stackBelow)]
          : []),
        ...(s.sidebar !== "none" && s.sidebarRatio !== "1:2"
          ? [formatStringProp("sidebarRatio", s.sidebarRatio)]
          : []),
      ];

      const formatPanel = (title: string, content: string, indent: string) =>
        `${indent}<Panel title="${title.replace(/"/g, '\\"')}">\n${formatJsxRichContent(content, `${indent}  `)}\n${indent}</Panel>`;

      if (usesNestedContentRow(config) && sidebarSlot) {
        const contentMarkup = contentSlots
          .map(
            (column) => `        <Section.Column>
${formatPanel(column.title, column.content, "          ")}
        </Section.Column>`,
          )
          .join("\n");
        const nestedRowProps = [
          `columns={${s.columns}}`,
          ...(s.gap !== "md" ? [`gap="${s.gap}"`] : []),
          ...(s.stackBelow !== "mobile"
            ? [`stackBelow="${s.stackBelow}"`]
            : []),
        ];
        const nestedRow = `      <Section.Row ${nestedRowProps.join(" ")}>
${contentMarkup}
      </Section.Row>`;

        const outerColumns =
          s.sidebar === "left"
            ? `      <Section.Column>
${formatPanel(sidebarSlot.title, sidebarSlot.content, "        ")}
      </Section.Column>
      <Section.Column>
${nestedRow}
      </Section.Column>`
            : `      <Section.Column>
${nestedRow}
      </Section.Column>
      <Section.Column>
${formatPanel(sidebarSlot.title, sidebarSlot.content, "        ")}
      </Section.Column>`;

        return `${importLine(["Panel", "Section"])}

<Section${formatOpeningProps(sectionProps)}>
  <Section.Row${formatOpeningProps(rowProps)}>
${outerColumns}
  </Section.Row>
</Section>`;
      }

      const columnMarkup = slots
        .map(
          (column) => `    <Section.Column>
${formatPanel(column.title, column.content, "      ")}
    </Section.Column>`,
        )
        .join("\n");

      return `${importLine(["Panel", "Section"])}

<Section${formatOpeningProps(sectionProps)}>
  <Section.Row${formatOpeningProps(rowProps)}>
${columnMarkup}
  </Section.Row>
</Section>`;
    }
    case "table": {
      const s = settings as ControlSettingsBySlug["table"];
      const columns = s.numericColumn
        ? `[
  { key: "team", label: "Team" },
  { key: "status", label: "Status" },
  { key: "components", label: "Components", align: "right" },
]`
        : `[
  { key: "team", label: "Team" },
  { key: "status", label: "Status" },
  { key: "components", label: "Components" },
]`;
      const rows = s.showEmpty
        ? "[]"
        : `[
  { id: "design", values: { team: "Design Systems", status: "Healthy", components: 42 } },
  { id: "web", values: { team: "Web Platform", status: "Adopting", components: 28 } },
  { id: "mobile", values: { team: "Mobile", status: "Reviewing", components: 16 } },
]`;
      const props = [
        formatExpressionProp("columns", "columns"),
        formatExpressionProp("rows", "rows"),
        formatExpressionProp("rowHeader", '{ key: "team" }'),
        formatStringProp("caption", s.caption),
        ...(s.density !== "comfortable"
          ? [formatStringProp("density", s.density)]
          : []),
        ...(s.striped ? [formatBoolProp("striped", true)] : []),
        ...(s.bordered ? [formatBoolProp("bordered", true)] : []),
        ...(s.showCaption ? [] : [formatBoolProp("showCaption", false)]),
        ...(s.showEmpty
          ? [
              formatStringProp(
                "emptyMessage",
                "No component adoption data available.",
              ),
            ]
          : []),
      ];
      return `${importLine(["Table"])}

const columns = ${columns};

const rows = ${rows};

<Table${formatSelfClosing(props)}`;
    }
    case "data-grid": {
      const s = settings as ControlSettingsBySlug["data-grid"];
      const gridDefaults = {
        filterable: s.filterable,
        resizable: s.resizable,
        sortable: s.sortable,
      };
      const columns = buildDataGridColumns({
        gridDefaults,
        numericColumns: s.numericColumns,
        q1Q2Resizable: s.q1Q2Resizable,
        q1Q2SortFilter: s.q1Q2SortFilter,
        teamResizable: s.rowHeaderResizable,
      });
      const demoRows = s.layout === "tree" ? dataGridTreeRows : dataGridRows;
      const props = [
        formatExpressionProp("columns", "columns"),
        formatExpressionProp("rows", "rows"),
        formatStringProp("caption", s.caption),
        ...(s.density !== "compact"
          ? [formatStringProp("density", s.density)]
          : []),
        ...(s.layout !== "flat" ? [formatStringProp("layout", s.layout)] : []),
        ...(s.layout === "grouped"
          ? [formatStringProp("groupBy", "group")]
          : []),
        ...(s.layout === "pivot"
          ? [formatExpressionProp("pivot", JSON.stringify(dataGridPivotConfig))]
          : []),
        ...(s.masterDetail && s.layout !== "pivot"
          ? [
              formatExpressionProp(
                "getDetailContent",
                "(row) => `Detail for ${row.values.team}`",
              ),
            ]
          : []),
        ...(s.virtualized ? [formatBoolProp("virtualized", true)] : []),
        ...(s.infiniteScroll && s.layout !== "tree" && s.layout !== "pivot"
          ? [
              formatBoolProp("hasMore", true),
              formatExpressionProp("onLoadMore", "() => loadMore()"),
            ]
          : []),
        ...(s.striped ? [] : [formatBoolProp("striped", false)]),
        ...(s.bordered ? [] : [formatBoolProp("bordered", false)]),
        ...(s.stickyHeader ? [] : [formatBoolProp("stickyHeader", false)]),
        ...(s.stickyFirstColumn
          ? []
          : [formatBoolProp("stickyFirstColumn", false)]),
        ...(s.columnManager ? [formatBoolProp("columnManager", true)] : []),
        ...(s.saveState ? [formatBoolProp("saveState", true)] : []),
        ...(s.savedViews ? [formatExpressionProp("views", "views")] : []),
      ];
      return `${importLine(["DataGrid"])}

const columns = ${formatDataGridColumnsForUsage(columns)};

const rows = ${formatDataGridRowsForUsage(demoRows)};
${s.savedViews ? `
const views = [
  { id: "quarterly", label: "Quarterly", hiddenColumnKeys: ["adoption", "coverage", "a11y", "velocity"] },
  { id: "adoption", label: "Adoption focus", hiddenColumnKeys: ["q1", "q2", "q3", "q4", "velocity"] },
];
` : ""}
<DataGrid${formatSelfClosing(props)}`;
    }
    case "skeleton": {
      const s = settings as ControlSettingsBySlug["skeleton"];
      const props = [
        ...(s.variant !== "text"
          ? [formatStringProp("variant", s.variant)]
          : []),
        ...(s.animation !== "shimmer"
          ? [formatStringProp("animation", s.animation)]
          : []),
        ...(s.lines !== 3 ? [formatNumberProp("lines", s.lines)] : []),
      ];
      return `${importLine(["Skeleton"])}

<Skeleton${formatSelfClosing(props)}`;
    }
    case "carousel": {
      const s = settings as ControlSettingsBySlug["carousel"];
      const props = [
        formatExpressionProp("images", "images"),
        ...(s.initialIndex !== 0
          ? [formatNumberProp("initialIndex", s.initialIndex)]
          : []),
        ...(s.loop ? [] : [formatBoolProp("loop", false)]),
        ...(s.showCaptions ? [] : [formatBoolProp("showCaptions", false)]),
        ...(s.showPips ? [] : [formatBoolProp("showPips", false)]),
      ];
      return `${importLine(["Carousel"])}

const images = [
  { id: "image-1", src: "/image-1.jpg", alt: "Two people standing in a neon sci-fi corridor.", caption: "Two people standing in a neon sci-fi corridor." },
  { id: "image-2", src: "/image-2.jpg", alt: "A person in a black jacket sitting beside neon cyberpunk panels.", caption: "A person in a black jacket sitting beside neon cyberpunk panels." },
  { id: "image-3", src: "/image-3.jpg", alt: "A black and white futuristic corridor with bright light strips.", caption: "A black and white futuristic corridor with bright light strips." },
  { id: "image-4", src: "/image-4.jpg", alt: "Abstract red and white futuristic city geometry.", caption: "Abstract red and white futuristic city geometry." },
];

<Carousel${formatSelfClosing(props)}`;
    }
    case "video-player": {
      const s = settings as ControlSettingsBySlug["video-player"];
      const props = [
        formatExpressionProp("tracks", "tracks"),
        ...(s.initialIndex !== 0
          ? [formatNumberProp("initialIndex", s.initialIndex)]
          : []),
        ...(s.showTitle ? [] : [formatBoolProp("showTitle", false)]),
        ...(s.autoPlay ? [formatBoolProp("autoPlay", true)] : []),
        ...(s.loop ? [formatBoolProp("loop", true)] : []),
        ...(s.loopPlaylist ? [] : [formatBoolProp("loopPlaylist", false)]),
        ...(s.muted ? [formatBoolProp("muted", true)] : []),
      ];
      const componentName = s.persistOnNavigation ? "PersistentVideoPlayer" : "VideoPlayer";
      return `${importLine([componentName])}

const tracks = [
  {
    id: "mirror-acoustic",
    src: "/media/demo-video.mp4",
    title: "I Look in the Mirror",
    previewTime: 10,
  },
  {
    id: "into-the-abyss",
    src: "/media/demo-video-abyss.mp4",
    title: "Into the Abyss",
    previewTime: 8,
  },
];

<${componentName}${formatSelfClosing(props)}`;
    }
    case "audio-player": {
      const s = settings as ControlSettingsBySlug["audio-player"];
      const props = [
        formatExpressionProp("tracks", "tracks"),
        ...(s.initialIndex !== 0
          ? [formatNumberProp("initialIndex", s.initialIndex)]
          : []),
        ...(s.showArtwork ? [] : [formatBoolProp("showArtwork", false)]),
        ...(s.autoPlay ? [formatBoolProp("autoPlay", true)] : []),
        ...(s.loop ? [formatBoolProp("loop", true)] : []),
        ...(s.loopPlaylist ? [] : [formatBoolProp("loopPlaylist", false)]),
      ];
      return `${importLine(["AudioPlayer"])}

const tracks = [
  {
    id: "mirror-acoustic",
    src: "/media/demo-audio.mp3",
    title: "I Look in the Mirror",
    artist: "Acoustic Mix",
  },
  {
    id: "abysmal-3",
    src: "/media/demo-audio-abysmal.mp3",
    title: "Abysmal",
    artist: "neofuture",
    artworkSrc: "/media/demo-audio-abysmal-art.jpg",
  },
];

<AudioPlayer${formatSelfClosing(props)}`;
    }
    case "lightbox": {
      const s = settings as ControlSettingsBySlug["lightbox"];
      const props = [
        formatExpressionProp("image", "image"),
        formatStringProp("triggerLabel", s.triggerLabel),
        ...(s.showCaptions ? [] : [formatBoolProp("showCaption", false)]),
        ...(s.dismissOnBackdrop
          ? []
          : [formatBoolProp("dismissOnBackdrop", false)]),
        ...(s.dismissOnEscape
          ? []
          : [formatBoolProp("dismissOnEscape", false)]),
      ];
      return `${importLine(["Lightbox"])}

const image = {
  id: "image-1",
  src: "/image-1.jpg",
  alt: "Two people standing in a neon sci-fi corridor.",
  caption: "Two people standing in a neon sci-fi corridor.",
};

<Lightbox${formatSelfClosing(props)}`;
    }
    case "image-thumbnail": {
      const s = settings as ControlSettingsBySlug["image-thumbnail"];
      const props = [
        formatExpressionProp("image", "image"),
        ...(s.size !== "medium" ? [formatStringProp("size", s.size)] : []),
        ...(s.showCaption ? [] : [formatBoolProp("showCaption", false)]),
        ...(s.openInLightbox ? [] : [formatBoolProp("openInLightbox", false)]),
      ];
      return `${importLine(["ImageThumbnail"])}

const image = {
  id: "image-1",
  src: "/image-1.jpg",
  alt: "Two people standing in a neon sci-fi corridor.",
  caption: "Two people standing in a neon sci-fi corridor.",
};

<ImageThumbnail${formatSelfClosing(props)}`;
    }
    case "image-gallery": {
      const s = settings as ControlSettingsBySlug["image-gallery"];
      const props = [
        formatExpressionProp("images", "images"),
        ...(s.columns !== 4 ? [formatNumberProp("columns", s.columns)] : []),
        ...(s.thumbnailSize !== "small"
          ? [formatStringProp("thumbnailSize", s.thumbnailSize)]
          : []),
        ...(s.showCaptions ? [] : [formatBoolProp("showCaptions", false)]),
      ];
      return `${importLine(["ImageGallery"])}

const images = [
  { id: "image-1", src: "/image-1.jpg", alt: "Two people standing in a neon sci-fi corridor.", caption: "Two people standing in a neon sci-fi corridor." },
  { id: "image-2", src: "/image-2.jpg", alt: "A person in a black jacket sitting beside neon cyberpunk panels.", caption: "A person in a black jacket sitting beside neon cyberpunk panels." },
  { id: "image-3", src: "/image-3.jpg", alt: "A black and white futuristic corridor with bright light strips.", caption: "A black and white futuristic corridor with bright light strips." },
  { id: "image-4", src: "/image-4.jpg", alt: "Abstract red and white futuristic city geometry.", caption: "Abstract red and white futuristic city geometry." },
];

<ImageGallery${formatSelfClosing(props)}`;
    }
    case "model-viewer": {
      const s = settings as ControlSettingsBySlug["model-viewer"];
      const props = [
        formatExpressionProp("asset", "asset"),
        ...(s.autoRotate ? [] : [formatBoolProp("autoRotate", false)]),
        ...(s.cameraControls ? [] : [formatBoolProp("cameraControls", false)]),
        ...(s.showCaption ? [] : [formatBoolProp("showCaption", false)]),
      ];
      return `${importLine(["ModelViewer"])}

const asset = {
  id: "control-panel",
  name: "Control panel",
  src: "/models/vx27/control-panel.glb",
  alt: "VX-27 sci-fi control panel 3D asset.",
  description: "Interactive terminal hardware from the VX-27 environment set.",
};

<ModelViewer${formatSelfClosing(props)}`;
    }
    case "model-lightbox": {
      const s = settings as ControlSettingsBySlug["model-lightbox"];
      const props = [
        formatExpressionProp("asset", "asset"),
        formatStringProp("triggerLabel", s.triggerLabel),
        ...(s.showCaption ? [] : [formatBoolProp("showCaption", false)]),
        ...(s.dismissOnBackdrop
          ? []
          : [formatBoolProp("dismissOnBackdrop", false)]),
        ...(s.dismissOnEscape
          ? []
          : [formatBoolProp("dismissOnEscape", false)]),
      ];
      return `${importLine(["ModelLightbox"])}

const asset = {
  id: "control-panel",
  name: "Control panel",
  src: "/models/vx27/control-panel.glb",
  alt: "VX-27 sci-fi control panel 3D asset.",
  description: "Interactive terminal hardware from the VX-27 environment set.",
};

<ModelLightbox${formatSelfClosing(props)}`;
    }
    case "model-thumbnail": {
      const s = settings as ControlSettingsBySlug["model-thumbnail"];
      const props = [
        formatExpressionProp("asset", "asset"),
        ...(s.size !== "medium" ? [formatStringProp("size", s.size)] : []),
        ...(s.showCaption ? [] : [formatBoolProp("showCaption", false)]),
        ...(s.openInLightbox ? [] : [formatBoolProp("openInLightbox", false)]),
      ];
      return `${importLine(["ModelThumbnail"])}

const asset = {
  id: "control-panel",
  name: "Control panel",
  src: "/models/vx27/control-panel.glb",
  alt: "VX-27 sci-fi control panel 3D asset.",
  description: "Interactive terminal hardware from the VX-27 environment set.",
};

<ModelThumbnail${formatSelfClosing(props)}`;
    }
    case "model-gallery": {
      const s = settings as ControlSettingsBySlug["model-gallery"];
      const props = [
        formatExpressionProp("assets", "assets"),
        ...(s.columns !== 4 ? [formatNumberProp("columns", s.columns)] : []),
        ...(s.thumbnailSize !== "small"
          ? [formatStringProp("thumbnailSize", s.thumbnailSize)]
          : []),
        ...(s.showCaptions ? [] : [formatBoolProp("showCaptions", false)]),
      ];
      return `${importLine(["ModelGallery"])}

const assets = ${formatModelAssetsForUsage()};

<ModelGallery${formatSelfClosing(props)}`;
    }
    case "tabs": {
      const s = settings as ControlSettingsBySlug["tabs"];
      const props = [
        formatExpressionProp("items", "items"),
        formatExpressionProp("value", "activeTab"),
        ...(s.orientation !== "horizontal"
          ? [formatStringProp("orientation", s.orientation)]
          : []),
        ...(s.variant !== "line"
          ? [formatStringProp("variant", s.variant)]
          : []),
        ...(s.fitted ? [formatBoolProp("fitted", true)] : []),
        formatExpressionProp("onValueChange", "setActiveTab"),
      ];
      return interactiveUsage({
        components: ["SelectField", "SwitchField", "Tabs", "TextField"],
        afterState: [
          "",
          "const items = [",
          `  {
    value: "overview",
    label: "Overview",
    content: <p>Review the main project status and current design-system health.</p>,
  },
  {
    value: "insights",
    label: "Insights",
    disabled: ${s.disabledSecond},
    content: <p>Track component usage, accessibility checks, and adoption.</p>,
  },
  {
    value: "settings",
    label: "Settings",
    content: <p>Configure release notes, ownership, and publishing preferences.</p>,
  },
  {
    value: "form",
    label: "Form",
    content: (
      <div>
        <TextField
          id="project-name"
          label="Project name"
          mode="stacked"
          labelPosition="left"
          type="text"
          value={projectName}
          onChange={(event) => setProjectName(event.target.value)}
        />
        <SelectField
          id="release-track"
          label="Release track"
          mode="stacked"
          labelPosition="left"
          options={["Stable", "Beta", "Experimental"]}
          value={releaseTrack}
          onChange={(event) => setReleaseTrack(event.target.value)}
        />
        <SwitchField
          id="notify-team"
          label="Notify team on publish"
          mode="flagged"
          labelPosition="right"
          checked={notifyTeam}
          onChange={(event) => setNotifyTeam(event.target.checked)}
        />
      </div>
    ),
  },
];`,
        ],
        state: [
          `const [activeTab, setActiveTab] = useState(${quote(s.activeValue)});`,
          `const [projectName, setProjectName] = useState("Opus");`,
          `const [releaseTrack, setReleaseTrack] = useState("Stable");`,
          `const [notifyTeam, setNotifyTeam] = useState(true);`,
        ],
        jsx: `<Tabs${formatSelfClosing(props)}`,
      });
    }
    case "accordion": {
      const s = settings as ControlSettingsBySlug["accordion"];
      const props = [
        formatStringProp("title", s.title),
        ...(s.defaultOpen ? [formatBoolProp("defaultOpen", true)] : []),
        ...(s.disabled ? [formatBoolProp("disabled", true)] : []),
      ];
      return `${importLine(["Accordion"])}

<Accordion${formatOpeningProps(props)}>
${formatJsxRichContent(s.content)}
</Accordion>`;
    }
    case "accordion-group": {
      const s = settings as ControlSettingsBySlug["accordion-group"];
      const groupProps = [
        ...(s.type !== "single" ? [formatStringProp("type", s.type)] : []),
        ...(s.collapsible ? [] : [formatBoolProp("collapsible", false)]),
        ...(s.defaultOpenFirst
          ? [formatStringProp("defaultValue", "getting-started")]
          : []),
      ];
      return `${importLine(["Accordion", "AccordionGroup"])}

<AccordionGroup${formatOpeningProps(groupProps)}>
  <Accordion title=${quote(s.itemOneTitle)} value="getting-started">
${formatJsxRichContent(s.itemOneContent, "    ")}
  </Accordion>
  <Accordion title=${quote(s.itemTwoTitle)} value="billing">
${formatJsxRichContent(s.itemTwoContent, "    ")}
  </Accordion>
  <Accordion title=${quote(s.itemThreeTitle)} value="support">
${formatJsxRichContent(s.itemThreeContent, "    ")}
  </Accordion>
</AccordionGroup>`;
    }
    case "show-more": {
      const s = settings as ControlSettingsBySlug["show-more"];
      const props = [
        ...(s.maxLines !== 3 ? [formatNumberProp("maxLines", s.maxLines)] : []),
        ...(s.showMoreLabel !== "Show more"
          ? [formatStringProp("showMoreLabel", s.showMoreLabel)]
          : []),
        ...(s.showLessLabel !== "Show less"
          ? [formatStringProp("showLessLabel", s.showLessLabel)]
          : []),
        ...(s.defaultExpanded ? [formatBoolProp("defaultExpanded", true)] : []),
      ];
      return `${importLine(["ShowMore"])}

<ShowMore${formatOpeningProps(props)}>
${formatJsxParagraphContent(s.content)}
</ShowMore>`;
    }
    case "chat-bubble": {
      const s = settings as ControlSettingsBySlug["chat-bubble"];
      const alignment = s.alignment ?? "right";
      const avatarName = s.avatarName || "You";
      const avatarImage = s.showAvatar && s.showAvatarImage ? s.avatarImage?.trim() : undefined;
      const content = s.content || "Write an editable reply here.";
      const firstMessage = s.firstMessage || "Here is a grouped chat message.";
      const betweenMessage = s.betweenMessage || "This editable middle message lets you test adjacent bubble widths.";
      const codeMessage = s.codeMessage || "```ts\\nconst answer = 42;\\n```";
      const time = s.time || "10:44";
      const replyProps = [
        formatStringProp("alignment", alignment),
        ...(s.showAvatar ? [formatExpressionProp("avatar", `{ name: ${quote(avatarName)}${avatarImage ? `, src: ${quote(avatarImage)}` : ""} }`)] : []),
        ...(s.lightBackground ? [formatStringProp("lightBackground", s.lightBackground)] : []),
        ...(s.darkBackground ? [formatStringProp("darkBackground", s.darkBackground)] : []),
        ...(!s.lightBackground && !s.darkBackground && s.background ? [formatStringProp("background", s.background)] : []),
        ...(s.showMore ? [formatBoolProp("showMore", true), formatNumberProp("showMoreMaxLines", s.maxLines || 3), formatStringProp("showMoreLabel", s.showMoreLabel), formatStringProp("showLessLabel", s.showLessLabel)] : []),
      ];
      return `${importLine(["ChatBubble"])}

<ChatBubble${formatOpeningProps(replyProps)}
  messages={[
    { content: ${quote(firstMessage)} },
    { content: ${quote(betweenMessage)} },
    { content: ${quote(codeMessage)} },
    { content: ${quote(content)}, time: ${quote(time)} },
  ]}
/>`;
    }
    case "lab-chat-conversation": {
      const s = settings as ControlSettingsBySlug["lab-chat-conversation"];
      const avatar = (name: string, src: string) => `{ name: ${quote(name)}${s.showAvatarImages && src ? `, src: ${quote(src)}` : ""} }`;
      const props = (alignment: "left" | "right", name: string, src: string, background: string) => [
        formatStringProp("alignment", alignment),
        formatExpressionProp("avatar", avatar(name, src)),
        ...(background ? [formatStringProp("background", background)] : []),
        ...(s.showMore ? [formatBoolProp("showMore", true), formatNumberProp("showMoreMaxLines", s.showMoreMaxLines)] : []),
      ];
      return `${importLine(["ChatBubble"])}

<div style={{ display: "grid", gap: 20 }}>
  <ChatBubble${formatOpeningProps(props("left", s.leftAvatarName, s.leftAvatarImage, s.leftBackground))}
    messages={[
      { content: ${quote(s.leftFirstMessage)} },
      { content: ${quote(s.leftReplyMessage)}, time: ${quote(s.leftTime)} },
    ]}
  />
  <ChatBubble${formatOpeningProps(props("right", s.rightAvatarName, s.rightAvatarImage, s.rightBackground))}
    messages={[
      { content: ${quote(s.rightFirstMessage)} },
      { content: ${quote(s.rightCodeMessage)}, time: ${quote(s.rightTime)} },
    ]}
  />
</div>`;
    }
    case "empty-state": {
      const s = settings as ControlSettingsBySlug["empty-state"];
      const actionParts: string[] = [];
      if (s.secondaryAction) {
        actionParts.push(
          `<Button variant="secondary" onClick={() => console.log("${s.secondaryActionLabel.toLowerCase().replace(/\s+/g, "-")}")}>${s.secondaryActionLabel}</Button>`,
        );
      }
      if (s.primaryAction) {
        actionParts.push(
          `<Button variant="primary" onClick={() => console.log("${s.primaryActionLabel.toLowerCase().replace(/\s+/g, "-")}")}>${s.primaryActionLabel}</Button>`,
        );
      }
      const props = [
        formatStringProp("title", s.title),
        formatStringProp("description", s.description),
        ...(s.density !== "comfortable"
          ? [formatStringProp("density", s.density)]
          : []),
        ...(s.showIcon ? [] : [formatExpressionProp("icon", "false")]),
        ...(s.showIcon ? [formatStringProp("icon", s.icon)] : []),
        ...(actionParts.length
          ? [
              formatExpressionProp(
                "actions",
                `<>\n    ${actionParts.join("\n    ")}\n  </>`,
              ),
            ]
          : []),
      ];
      const imports = actionParts.length
        ? ["Button", "EmptyState"]
        : ["EmptyState"];
      return `${importLine(imports)}

<EmptyState${formatSelfClosing(props)}`;
    }
    case "badge": {
      const s = settings as ControlSettingsBySlug["badge"];
      const props = [
        formatStringProp("label", s.label),
        ...(s.tone !== "neutral" ? [formatStringProp("tone", s.tone)] : []),
        ...(s.variant !== "soft"
          ? [formatStringProp("variant", s.variant)]
          : []),
        ...(s.size !== "md" ? [formatStringProp("size", s.size)] : []),
        ...(s.dot ? [formatBoolProp("dot", true)] : []),
        ...(s.showCount ? [`count={${s.count}}`] : []),
      ];
      return `${importLine(["Badge"])}\n\n<Badge${formatSelfClosing(props)}`;
    }
    case "avatar": {
      const s = settings as ControlSettingsBySlug["avatar"];
      const props = [
        formatStringProp("name", s.name),
        ...(s.size !== "md" ? [formatStringProp("size", s.size)] : []),
        ...(s.shape !== "circle" ? [formatStringProp("shape", s.shape)] : []),
        ...(s.srcEnabled && s.src ? [formatStringProp("src", s.src)] : []),
      ];
      return `${importLine(["Avatar"])}\n\n<Avatar${formatSelfClosing(props)}`;
    }
    case "avatar-group": {
      const s = settings as ControlSettingsBySlug["avatar-group"];
      const props = [
        formatExpressionProp("items", "items"),
        ...(s.max !== 4 ? [formatNumberProp("max", s.max)] : []),
        ...(s.size !== "md" ? [formatStringProp("size", s.size)] : []),
      ];
      return `${importLine(["AvatarGroup"])}

const items = ${formatAvatarGroupItemsForUsage()};

<AvatarGroup${formatSelfClosing(props)}`;
    }
    case "list": {
      const s = settings as ControlSettingsBySlug["list"];
      const props = [
        formatExpressionProp("items", "items"),
        formatExpressionProp("onItemClick", '(item) => console.log("Open", item.title)'),
        ...(s.density !== "comfortable"
          ? [formatStringProp("density", s.density)]
          : []),
        ...(s.ordered ? [formatBoolProp("ordered", true)] : []),
      ];
      return `${importLine(["List"])}

const items = ${formatListItemsForUsage(s.showIcons)};

<List${formatSelfClosing(props)}`;
    }
    case "description-list": {
      const s = settings as ControlSettingsBySlug["description-list"];
      const props = [
        formatExpressionProp("items", "items"),
        ...(s.layout !== "stacked"
          ? [formatStringProp("layout", s.layout)]
          : []),
      ];
      return `${importLine(["DescriptionList"])}

const items = ${formatDescriptionListItemsForUsage()};

<DescriptionList${formatSelfClosing(props)}`;
    }
    case "divider": {
      const s = settings as ControlSettingsBySlug["divider"];
      const props = [
        ...(s.orientation !== "horizontal"
          ? [formatStringProp("orientation", s.orientation)]
          : []),
        ...(s.tone !== "default" ? [formatStringProp("tone", s.tone)] : []),
        ...(s.labelEnabled && s.orientation === "horizontal"
          ? [formatStringProp("label", s.label)]
          : []),
      ];
      return `${importLine(["Divider"])}\n\n<Divider${formatSelfClosing(props)}`;
    }
    case "content-timeline": {
      const s = settings as ControlSettingsBySlug["content-timeline"];

      if (s.includeGroups) {
        return `${importLine(["ContentTimeline"])}

const groups = ${formatContentTimelineGroupsForUsage(s.includeStatus, s.rowStyles, s.includeTags)};

<ContentTimeline groups={groups} />`;
      }

      return `${importLine(["ContentTimeline"])}

const items = ${formatContentTimelineItemsForUsage(s.includeStatus, s.rowStyles, s.includeTags)};

<ContentTimeline items={items} />`;
    }
    case "tree-menu": {
      const s = settings as ControlSettingsBySlug["tree-menu"];
      return `${importLine(["TreeMenu"])}

const nodes = [
  {
    id: "documents",
    label: "Documents",
    icon: "folder",
    meta: 3,
    children: [
      { id: "contracts", label: "Contracts", icon: "folder", meta: 12 },
      { id: "proposals", label: "Proposals", icon: "folder", meta: 8 },
    ],
  },
];

<TreeMenu
  nodes={nodes}
  defaultSelectedId="contracts"${s.expandRoots ? '\n  defaultExpandedIds={["documents"]}' : ""}${s.showMeta ? "" : "\n  showMeta={false}"}
  onSelect={(node) => console.log("Selected", node.label)}
  onExpandedChange={(ids, node, expanded) => console.log(ids, node.label, expanded)}
/>`;
    }
    case "tree-view": {
      const s = settings as ControlSettingsBySlug["tree-view"];
      return `${importLine(["TreeView"])}

const nodes = ${formatTreeViewNodesForUsage()};

<TreeView nodes={nodes}${s.expandRoots ? ' defaultExpandedIds={["product", "engineering"]}' : ""} />`;
    }
    case "masonry-grid": {
      const s = settings as ControlSettingsBySlug["masonry-grid"];
      const props = [
        formatExpressionProp("items", "items"),
        formatExpressionProp("onItemClick", '(item) => console.log("Open", item.title)'),
        ...(s.columns !== 3 ? [formatNumberProp("columns", s.columns)] : []),
        ...(s.gap !== 12 ? [formatNumberProp("gap", s.gap)] : []),
      ];
      return `${importLine(["MasonryGrid"])}

const items = ${formatMasonryItemsForUsage()};

<MasonryGrid${formatSelfClosing(props)}`;
    }
    case "property-grid": {
      const s = settings as ControlSettingsBySlug["property-grid"];
      return `${importLine(["PropertyGrid"])}

const items = ${formatPropertyItemsForUsage(s.copyable)};

<PropertyGrid items={items}${s.bordered ? " bordered" : ""} />`;
    }
    case "desktop-window": {
      return interactiveUsage({
        components: ["DesktopWindow"],
        state: [],
        jsx: `<div style={{ height: 420, position: "relative", width: "100%" }}>
  <DesktopWindow
    defaultRect={{ height: 300, width: 500, x: 80, y: 40 }}
    title="Customer record"
    onClose={() => console.log("Close customer record")}
    onFocus={() => console.log("Focus customer record")}
    onMaximizeChange={(maximized) => console.log("Maximized", maximized)}
    onMinimizeChange={(minimized) => console.log("Minimized", minimized)}
    onRectChange={(rect) => console.log("Window rect", rect)}
  >
    <div style={{ padding: 20 }}>Drag the title bar or resize from any edge.</div>
  </DesktopWindow>
</div>`,
      });
    }
    case "desktop-dock": {
      const s = settings as ControlSettingsBySlug["desktop-dock"];
      return interactiveUsage({
        components: ["DesktopDock"],
        preamble: [
          `const dockItems = [
  { active: true, id: "files", icon: "folder-open", label: "Files", tone: "blue" },
  { id: "contacts", icon: "users", label: "Contacts" },
  { id: "settings", icon: "gear", label: "Settings", tone: "blue" },
];`,
        ],
        state: [`const [dockSize, setDockSize] = useState(${s.size});`],
        jsx: `<div style={{ height: 160, position: "relative", width: "100%" }}>
  <DesktopDock
    autoHide={${s.autoHide}}
    items={dockItems}
    position=${quote(s.position)}
    resizable={${s.resizable}}
    size={dockSize}
    onItemClick={(item) => console.log("Open", item.label)}
    onSizeChange={setDockSize}
  />
</div>`,
      });
    }
    case "desktop-icon": {
      return interactiveUsage({
        components: ["DesktopIcon"],
        state: ["const [selected, setSelected] = useState(false);"],
        jsx: `<DesktopIcon
  icon="folder-open"
  label="Documents"
  selected={selected}
  tone="blue"
  onOpen={() => console.log("Open Documents")}
  onSelect={() => setSelected(true)}
/>`,
      });
    }
    case "desktop": {
      const desktopSettings = settings as Partial<
        ControlSettingsBySlug["lab-desktop-environment"]
      >;
      return interactiveUsage({
        components: ["CatalogIcon", "Desktop", "VideoPlayer"],
        preamble: [
          `const demoVideoTracks = [
  { id: "product-tour", src: "/media/demo-video.mp4", title: "Product tour" },
  { id: "feature-film", src: "/media/demo-video-abyss.mp4", title: "Feature film" },
];

const rowStyle = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  width: "100%",
  padding: 10,
  border: "1px solid var(--opus-border)",
  borderRadius: 8,
  background: "var(--opus-panel)",
  color: "var(--opus-text)",
};

const desktopIconStyle = {
  width: 18,
  height: 18,
  flex: "0 0 18px",
  color: "var(--opus-accent)",
};

const desktopApps = [
  {
    id: "files",
    label: "Documents",
    icon: "folder-open",
    tone: "blue",
    showInDock: true,
    showOnDesktop: true,
    initiallyOpen: true,
    rect: { x: 120, y: 54, width: 560, height: 390 },
    render: (onAction) => (
      <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", height: "100%" }}>
        <aside style={{ padding: 10, borderRight: "1px solid var(--opus-border)" }}>
          {["Home", "Documents", "Pictures", "Shared"].map((label) => (
            <button key={label} onClick={() => onAction(\`Open \${label}\`)} style={{ ...rowStyle, marginBottom: 6 }} type="button">
              <CatalogIcon iconName="folder" style={desktopIconStyle} /> {label}
            </button>
          ))}
        </aside>
        <main style={{ padding: 16 }}>
          <h2 style={{ marginTop: 0 }}>Recent documents</h2>
          {["CRM brief.pdf", "Q3 forecast.xlsx", "Brand assets", "Customer notes.docx"].map((name) => (
            <button key={name} onClick={() => onAction(\`Open \${name}\`)} style={{ ...rowStyle, marginBottom: 8 }} type="button">
              <CatalogIcon iconName="file-lines" style={desktopIconStyle} /> {name}
            </button>
          ))}
        </main>
      </div>
    ),
  },
  {
    id: "activity",
    label: "Notifications",
    icon: "bell",
    showInDock: true,
    showOnDesktop: false,
    initiallyOpen: true,
    rect: { x: 410, y: 225, width: 330, height: 290 },
    render: (onAction) => (
      <div style={{ display: "grid", gap: 8, padding: 14 }}>
        <h2 style={{ margin: 0 }}>Activity</h2>
        {["Proposal approved", "New task assigned", "Invoice needs review"].map((label) => (
          <button key={label} onClick={() => onAction(label)} style={rowStyle} type="button">
            <CatalogIcon iconName="bell" style={desktopIconStyle} /> {label}
          </button>
        ))}
      </div>
    ),
  },
  {
    id: "contacts",
    label: "Contacts",
    icon: "users",
    tone: "blue",
    showInDock: true,
    showOnDesktop: true,
    initiallyOpen: false,
    rect: { x: 170, y: 74, width: 500, height: 380 },
    render: (onAction) => (
      <div style={{ display: "grid", gap: 8, padding: 14 }}>
        <h2 style={{ margin: 0 }}>Contacts</h2>
        {["Emma Davis", "Michael Brown", "Olivia Wilson", "Noah Patel"].map((name) => (
          <button key={name} onClick={() => onAction(\`Open contact \${name}\`)} style={rowStyle} type="button">
            <CatalogIcon iconName="user" style={desktopIconStyle} /> {name}
          </button>
        ))}
      </div>
    ),
  },
  {
    id: "video",
    label: "Video Player",
    icon: "circle-play",
    tone: "blue",
    showInDock: true,
    showOnDesktop: true,
    initiallyOpen: false,
    rect: { x: 195, y: 88, width: 650, height: 430 },
    render: (onAction) => (
      <VideoPlayer
        edgeToEdge
        onAction={(action) => onAction(\`Video \${action}\`)}
        showShare
        showTitle
        tracks={demoVideoTracks}
      />
    ),
  },
  {
    id: "settings",
    label: "Settings",
    icon: "gear",
    tone: "blue",
    showInDock: true,
    showOnDesktop: true,
    initiallyOpen: false,
    rect: { x: 210, y: 92, width: 470, height: 360 },
    render: (onAction) => (
      <div style={{ display: "grid", gap: 8, padding: 14 }}>
        <h2 style={{ margin: 0 }}>Settings</h2>
        {["Appearance", "Notifications", "Privacy & Security", "Accessibility"].map((label) => (
          <button key={label} onClick={() => onAction(\`Open \${label} settings\`)} style={rowStyle} type="button">
            <CatalogIcon iconName="gear" style={desktopIconStyle} /> {label}
          </button>
        ))}
      </div>
    ),
  },
];`,
        ],
        state: [
          `const handleAppAction = (action) => console.log(action);`,
          `const dockItems = desktopApps.filter((app) => app.showInDock).map(({ id, icon, label, tone }) => ({ id, icon, label, tone }));`,
          `const shortcuts = desktopApps.filter((app) => app.showOnDesktop).map(({ id, icon, label, tone }) => ({ id, icon, label, tone }));`,
          `const windows = desktopApps.map((app, index) => ({
  id: app.id,
  icon: app.icon,
  title: app.label,
  tone: app.tone,
  open: app.initiallyOpen,
  rect: app.rect,
  zIndex: index + 2,
  content: app.render(handleAppAction),
}));`,
        ],
        jsx: `<div data-full-bleed="true" style={{ width: "100%", height: "100%" }}>
  <Desktop
    dockAutoHide={${desktopSettings.dockAutoHide ?? false}}
    dockSize={${desktopSettings.dockSize ?? 40}}
    dockItems={dockItems}
    edgeToEdge
    shortcuts={shortcuts}
    windows={windows}
    onAction={(action, id) => console.log(action, id)}
    wallpaper="aurora"
  />
</div>`,
      });
    }
    case "stack": {
      const s = settings as ControlSettingsBySlug["stack"];
      return `${importLine(["Stack"])}

<Stack direction="${s.direction}" gap={${s.gap}}${s.wrap ? " wrap" : ""}>
${formatLayoutTileChildren(4)}
</Stack>`;
    }
    case "columns": {
      const s = settings as ControlSettingsBySlug["columns"];
      const directionProp =
        s.direction !== "row" ? ` direction="${s.direction}"` : "";
      const columnsProp = s.columns !== 3 ? ` columns={${s.columns}}` : "";
      const gapProp = s.gap !== 16 ? ` gap={${s.gap}}` : "";
      return `${importLine(["Columns"])}

<Columns${directionProp}${columnsProp}${gapProp}>
${formatLayoutTileChildren()}
</Columns>`;
    }
    case "grid": {
      const s = settings as ControlSettingsBySlug["grid"];
      return `${importLine(["Grid"])}

<Grid columns={${s.columns}} gap={${s.gap}}>
${formatLayoutTileChildren()}
</Grid>`;
    }
    case "splitter": {
      const s = settings as ControlSettingsBySlug["splitter"];
      return `${importLine(["Splitter"])}

<Splitter orientation="${s.orientation}" defaultSize={${s.defaultSize}}>
  <div>Primary</div>
  <div>Secondary</div>
</Splitter>`;
    }
    case "resize-handle": {
      const s = settings as ControlSettingsBySlug["resize-handle"];
      const isHorizontal = s.orientation === "horizontal";
      const primaryLabel = "Pane A";
      const stateName = isHorizontal ? "topHeight" : "leftWidth";
      const setterName = isHorizontal ? "setTopHeight" : "setLeftWidth";
      const minName = isHorizontal ? "MIN_TOP_HEIGHT" : "MIN_LEFT_WIDTH";
      const maxName = isHorizontal ? "MAX_TOP_HEIGHT" : "MAX_LEFT_WIDTH";
      const startCoordinate = isHorizontal ? "startY" : "startX";
      const startSize = isHorizontal ? "startHeight" : "startWidth";
      const clientCoordinate = isHorizontal ? "clientY" : "clientX";
      const cssTemplate = isHorizontal
        ? `gridTemplateRows: ${stateName} + "px 8px minmax(0, 1fr)"`
        : `gridTemplateColumns: ${stateName} + "px 8px minmax(0, 1fr)"`;
      const containerSize = isHorizontal ? "height: 320" : "minHeight: 220";
      const firstPane = "Pane A";
      const secondPane = "Pane B";
      const decreaseKey = isHorizontal ? "ArrowUp" : "ArrowLeft";
      const increaseKey = isHorizontal ? "ArrowDown" : "ArrowRight";
      const initialSize = isHorizontal ? 96 : 260;
      const minSize = isHorizontal ? 64 : 160;
      const maxSize = isHorizontal ? 180 : 420;
      return `${usageClientPrefix()}
${importLine(["ResizeHandle"])}

const ${minName} = ${minSize};
const ${maxName} = ${maxSize};

export default function Example() {
  const [${stateName}, ${setterName}] = useState(${initialSize});

  const clampSize = (size) => Math.min(Math.max(size, ${minName}), ${maxName});
  const resizeBy = (delta) => ${setterName}((current) => clampSize(current + delta));

  const startResize = (event) => {
    event.preventDefault();
    const ${startCoordinate} = event.${clientCoordinate};
    const ${startSize} = ${stateName};

    const handlePointerMove = (moveEvent) => {
      ${setterName}(clampSize(${startSize} + moveEvent.${clientCoordinate} - ${startCoordinate}));
    };

    const stopResize = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopResize);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopResize, { once: true });
  };

  const handleKeyDown = (event) => {
    if (event.key === "${decreaseKey}") {
      event.preventDefault();
      resizeBy(-16);
    }

    if (event.key === "${increaseKey}") {
      event.preventDefault();
      resizeBy(16);
    }
  };

  return (
    <div
      style={{
        display: "grid",
        ${cssTemplate},
        ${containerSize},
      }}
    >
      <aside style={{ padding: 16 }}>${firstPane}</aside>
      <ResizeHandle
        aria-label="Resize ${primaryLabel}"
        aria-valuemax={${maxName}}
        aria-valuemin={${minName}}
        aria-valuenow={${stateName}}
        background="${s.background}"
        height="${s.height}"
        orientation="${s.orientation}"
        transparent={${s.transparent}}
        onKeyDown={handleKeyDown}
        onPointerDown={startResize}
      />
      <main style={{ padding: 16 }}>${secondPane}</main>
    </div>
  );
}`;
    }
    case "resizable-panel": {
      const s = settings as ControlSettingsBySlug["resizable-panel"];
      return `${importLine(["ResizablePanel"])}

<ResizablePanel defaultWidth={${s.defaultWidth}} defaultHeight={${s.defaultHeight}}>
  Resizable content
</ResizablePanel>`;
    }
    case "dock-layout": {
      const s = settings as ControlSettingsBySlug["dock-layout"];
      const dockProps = formatDockLayoutProps(s);
      return `${importLine(["DockLayout"])}

<DockLayout${dockProps ? ` ${dockProps}` : ""}>
  Centre workspace
</DockLayout>`;
    }
    case "three-pane-layout": {
      const s = settings as ControlSettingsBySlug["three-pane-layout"];
      const layoutProps = formatThreePaneLayoutProps(s);
      return `${importLine(["ThreePaneLayout"])}

<ThreePaneLayout
  ${layoutProps}
>
  <section>
    <h2>Workspace</h2>
    <p>Main content stays fluid while sidebars keep persisted widths.</p>
  </section>
</ThreePaneLayout>`;
    }
    case "custom-scrollbar": {
      const s = settings as ControlSettingsBySlug["custom-scrollbar"];
      return `${importLine(["CustomScrollbar"])}

<CustomScrollbar
  autoHide={${s.autoHide}}
  horizontalThumbShape="${s.horizontalThumbShape}"
  horizontalTrackShape="${s.horizontalTrackShape}"
  maxHeight={${s.maxHeight}}
  minThumbSize={${s.minThumbSize}}
  orientation="${s.orientation}"
  showOnHover={${s.showOnHover}}
  thickness={${s.thickness}}
  trackInset={${s.trackInset}}
  verticalThumbShape="${s.verticalThumbShape}"
  verticalTrackShape="${s.verticalTrackShape}"
>
  <div style={{ padding: 12, display: "grid", gap: 6 }}>
${formatScrollAreaContent()}
  </div>
</CustomScrollbar>`;
    }
    case "scroll-area": {
      const s = settings as ControlSettingsBySlug["scroll-area"];
      return `${importLine(["ScrollArea"])}

<ScrollArea autoHide={${s.autoHide}} maxHeight={${s.maxHeight}} orientation="${s.orientation}" showOnHover={${s.showOnHover}} thickness={${s.thickness}}>
  <div style={{ padding: 12, display: "grid", gap: 6 }}>
${formatScrollAreaContent()}
  </div>
</ScrollArea>`;
    }
    case "aspect-ratio": {
      const s = settings as ControlSettingsBySlug["aspect-ratio"];
      return `${importLine(["AspectRatio"])}

<AspectRatio ratio="${s.ratio}">
  <div
    aria-label="Example media"
    role="img"
    style={{
      width: "100%",
      height: "100%",
      background: "linear-gradient(135deg, var(--opus-accent), var(--opus-panel))",
    }}
  />
</AspectRatio>`;
    }
    case "container": {
      const s = settings as ControlSettingsBySlug["container"];
      return `${importLine(["Container"])}

<Container size="${s.size}"${s.padded ? "" : " padded={false}"}>
  Page content
</Container>`;
    }
    case "spacer": {
      const s = settings as ControlSettingsBySlug["spacer"];
      return `${importLine(["Spacer"])}

<div>
  <div>Above</div>
  <Spacer axis="${s.axis}" size="${s.size}"${s.flex ? " flex" : ""} />
  <div>Below</div>
</div>`;
    }
    case "breadcrumb": {
      const s = settings as ControlSettingsBySlug["breadcrumb"];
      return `${importLine(["Breadcrumb"])}

<Breadcrumb
  separator="${s.separator}"
  items={${formatBreadcrumbItemsForUsage()}}
/>`;
    }
    case "pagination": {
      const s = settings as ControlSettingsBySlug["pagination"];
      return `${importLine(["Pagination"])}

<Pagination page={${s.page}} pageCount={${s.pageCount}} onPageChange={(page) => console.log(page)} />`;
    }
    case "page-header": {
      const s = settings as ControlSettingsBySlug["page-header"];
      const breadcrumbs = s.showBreadcrumbs
        ? `\n  breadcrumbs={<Breadcrumb items={${formatBreadcrumbItemsForUsage()}} />}`
        : "";
      const actions = s.showActions
        ? `\n  actions={<><Button type="button" variant="secondary">Share</Button><Button type="button" variant="primary">Edit</Button></>}`
        : "";
      return `${importLine(["PageHeader", "Button", "Breadcrumb"])}

<PageHeader
  eyebrow="Navigation"
  title="Page header"
  description="Composable page chrome for documentation and application shells."${breadcrumbs}${actions}
/>`;
    }
    case "toolbar": {
      const s = settings as ControlSettingsBySlug["toolbar"];
      return `${importLine(["Toolbar", "Button"])}

<Toolbar${s.dense ? " dense" : ""} start={<Button variant="secondary" onClick={() => console.log("filter")}>Filter</Button>} end={<Button onClick={() => console.log("publish")}>Publish</Button>}>
  <Button variant="light" onClick={() => console.log("undo")}>Undo</Button>
</Toolbar>`;
    }
    case "application-footer": {
      const s = settings as ControlSettingsBySlug["application-footer"];
      const props = [
        ...(s.showActions
          ? [
              formatExpressionProp(
                "actions",
                `[{ id: "help", iconName: "circle-question", label: "Help", onSelect: () => console.log("Help") }, { id: "guide", iconName: "book-open", label: "User guide" }, { id: "settings", iconName: "gear", label: "Settings" }]`,
              ),
            ]
          : []),
        formatStringProp("productName", "CRM"),
        ...(s.showVersion ? [formatStringProp("version", "v1.0.0")] : []),
        ...(s.showBrand ? [] : [formatBoolProp("showBrand", false)]),
        ...(s.showVersion ? [] : [formatBoolProp("showVersion", false)]),
        ...(s.showActions ? [] : [formatBoolProp("showActions", false)]),
      ];
      return `${importLine(["ApplicationFooter"])}\n\n<ApplicationFooter${formatSelfClosing(props)}`;
    }
    case "application-header": {
      const s = settings as ControlSettingsBySlug["application-header"];
      return `${importLine(["ApplicationHeader"])}

<ApplicationHeader
  actions={[
    { id: "notifications", iconName: "bell", label: "Notifications", count: 8 },
    { id: "messages", iconName: "envelope", label: "Messages", count: 3 },
    { id: "calendar", iconName: "calendar", label: "Calendar" },
  ]}
  createItems={[
    { id: "company", label: "Add Company", iconName: "building", onSelect: () => console.log("add company") },
    { id: "contact", label: "Add Contact", iconName: "user-plus", onSelect: () => console.log("add contact") },
    { id: "task", label: "Add Task", iconName: "list-check", onSelect: () => console.log("add task") },
  ]}
  onCreateSelect={(item) => console.log("selected", item.id)}${s.showSearch ? "" : "\n  showSearch={false}"}${s.showProfile ? '\n  profile={{ name: "Carl Fearby", role: "Administrator", src: "/user-profile-carl.png" }}' : ""}
/>`;
    }
    case "bottom-navigation": {
      const s = settings as ControlSettingsBySlug["bottom-navigation"];
      return `${importLine(["BottomNavigation"])}

<BottomNavigation
  value="${s.value}"
  items={${formatBottomNavItemsForUsage()}}
  onChange={(id) => console.log(id)}
/>`;
    }
    case "navigation-rail": {
      const s = settings as ControlSettingsBySlug["navigation-rail"];
      return `${importLine(["NavigationRail"])}

<NavigationRail
  value="${s.value}"${s.collapsed ? "\n  collapsed" : ""}
  items={${formatRailItemsForUsage()}}
  onChange={(id) => console.log(id)}
/>`;
    }
    case "split-button": {
      const s = settings as ControlSettingsBySlug["split-button"];
      return `${importLine(["SplitButton"])}

<SplitButton
  variant="${s.variant}"
  actions={${formatSplitActionsForUsage()}}
  onClick={() => console.log("save")}
  onActionSelect={(id) => console.log(id)}
>
  Save
</SplitButton>`;
    }
    case "fab": {
      const s = settings as ControlSettingsBySlug["fab"];
      return `${importLine(["FloatingActionButton"])}

<FloatingActionButton label="Create" icon="+" size="${s.size}"${s.extended ? " extended" : ""} onClick={() => console.log("create")} />`;
    }
    case "tile": {
      const s = settings as ControlSettingsBySlug["tile"];
      return `${importLine(["Tile"])}

<Tile
  label="${s.label}"
  tone="${s.tone}"
  icon="${s.icon}"
  onClick={() => console.log("${s.label.toLowerCase().replace(/\s+/g, "-")}")}
/>`;
    }
    case "tiles": {
      const s = settings as ControlSettingsBySlug["tiles"];
      return `${usageClientPrefix()}
${importLine(["Tiles"])}

const handleTile = (id) => console.log(id);
const items = ${formatTilesForUsage()};

<Tiles items={items} layout="${s.layout}" />`;
    }
    case "stat-tile": {
      const s = settings as ControlSettingsBySlug["stat-tile"];
      return `${importLine(["StatTile"])}

<StatTile
  label="${s.label}"
  value="${s.value}"
  icon="${s.icon}"
  tone="${s.tone}"
  trend="${s.trend}"
  trendValue="${s.trendValue}"
  comparison="${s.comparison}"
  onClick={() => console.log("${s.label.toLowerCase().replace(/\s+/g, "-")}")}
/>`;
    }
    case "stat-tiles": {
      const s = settings as ControlSettingsBySlug["stat-tiles"];
      return `${usageClientPrefix()}
${importLine(["StatTiles"])}

const handleStatTile = (id) => console.log(id);
const items = ${formatStatTilesForUsage()};

<StatTiles items={items} layout="${s.layout}" />`;
    }
    case "property-inspector": {
      const s = settings as ControlSettingsBySlug["property-inspector"];
      return `${importLine(["PropertyInspector"])}

const items = ${formatPropertyInspectorItemsForUsage()};

<PropertyInspector items={items}${s.searchable ? " searchable" : ""} onChange={(id, value) => console.log(id, value)} />`;
    }
    case "filter-builder": {
      const s = settings as ControlSettingsBySlug["filter-builder"];
      return `${usageClientPrefix()}
${importLine(["FilterBuilder"])}

const [conditions, setConditions] = useState(${formatFilterConditionsForUsage(s.seedCount)});

<FilterBuilder conditions={conditions} fields={${formatInspectorFieldsForUsage()}} onChange={setConditions} />`;
    }
    case "query-builder": {
      const s = settings as ControlSettingsBySlug["query-builder"];
      return `${usageClientPrefix()}
${importLine(["QueryBuilder"])}

const [group, setGroup] = useState(${formatQueryGroupForUsage(s.combinator)});

<QueryBuilder fields={${formatInspectorFieldsForUsage()}} group={group} onChange={setGroup} />`;
    }
    case "rule-builder": {
      const s = settings as ControlSettingsBySlug["rule-builder"];
      return `${usageClientPrefix()}
${importLine(["RuleBuilder"])}

const [rules, setRules] = useState(${formatRulesForUsage(s.showDisabled)});

<RuleBuilder rules={rules} onChange={setRules} />`;
    }
    case "permissions-matrix": {
      return `${importLine(["PermissionsMatrix"])}

const permissions = ${formatPermissionsForUsage()};

<PermissionsMatrix
  roles={${formatPermissionsRolesForUsage()}}
  resources={${formatPermissionsResourcesForUsage()}}
  permissions={permissions}
  onChange={(role, resource, level) => console.log(role, resource, level)}
/>`;
    }
    case "dual-list-builder": {
      const s = settings as ControlSettingsBySlug["dual-list-builder"];
      return `${usageClientPrefix()}
${importLine(["DualListBuilder"])}

const available = ${formatDualListAvailableForUsage()};
const [selectedIds, setSelectedIds] = useState(${formatDualListSelectedForUsage(s.selectedCount)});

<DualListBuilder available={available} selectedIds={selectedIds} onChange={setSelectedIds} />`;
    }
    case "scheduler": {
      const s = settings as ControlSettingsBySlug["scheduler"];
      return `${importLine(["Scheduler"])}

const events = ${formatSchedulerEventsForUsage()};

<Scheduler events={events} startHour={${s.startHour}} endHour={${s.endHour}} />`;
    }
    case "kanban-board": {
      const s = settings as ControlSettingsBySlug["kanban-board"];
      const cardClickAction = s.cardClickAction ?? "modal";
      const cardClickProp =
        cardClickAction === "callback"
          ? '\n      onCardClick={(card) => setLastAction(`Opened "${card.title}"`)}'
          : "";
      const state = [
        `const cards = ${formatKanbanCardsForUsage()};`,
        `const tags = ${formatKanbanTagsForUsage()};`,
        `const members = ${formatKanbanMembersForUsage()};`,
        `const [columns, setColumns] = useState(${formatKanbanColumnsForUsage()});`,
        ...(cardClickAction === "callback"
          ? ['const [lastAction, setLastAction] = useState("Click a card to fire onCardClick.");']
          : []),
      ];
      const callbackStatus =
        cardClickAction === "callback"
          ? `\n    <p style={{ margin: 0, opacity: 0.75 }}>{lastAction}</p>`
          : "";

      return interactiveUsage({
        components: ["KanbanBoard", "JsonViewer"],
        state,
        jsx: `(
  <div style={{ display: "grid", gap: 12, width: "100%" }}>
    <div style={{ height: 600, minHeight: 420 }}>
      <KanbanBoard
        cards={cards}
        columns={columns}
        defaultMembers={members}
        defaultTags={tags}${s.interactive ? "\n        onChange={setColumns}" : ""}${cardClickAction === "none" ? "\n        ticketView={false}" : ""}${cardClickProp}
        onBoardDelete={() => setColumns([])}
      />
    </div>
    <JsonViewer collapsedDepth={2} value={{ cards, columns }} />${callbackStatus}
  </div>
)`,
      });
    }
    case "calendar": {
      const s = settings as ControlSettingsBySlug["calendar"];
      const events = s.showEvents ? formatCalendarEventsForUsage() : "[]";
      return `${importLine(["Calendar", "useState"])}

function CalendarExample() {
  const [selectedDate, setSelectedDate] = useState<string>();

  return (
    <>
      <Calendar
        events={${events}}
        onSelectDate={setSelectedDate}${s.openDayOnSelect ? "" : "\n        openDayOnSelect={false}"}
        selectedDate={selectedDate}${s.showMonthYearPicker ? "" : "\n        showMonthYearPicker={false}"}
      />
      <p>{selectedDate ? \`Opened or selected: \${selectedDate}\` : "Click a day to open its schedule."}</p>
    </>
  );
}

<CalendarExample />`;
    }
    case "resource-planner": {
      const s = settings as ControlSettingsBySlug["resource-planner"];
      return `${importLine(["ResourcePlanner"])}

<ResourcePlanner
  startHour={${s.startHour}}
  endHour={${s.endHour}}
  resources={${formatResourcePlannerResourcesForUsage()}}
  items={${formatResourcePlannerItemsForUsage()}}
  onItemClick={(item) => console.log("Open", item.label)}
/>`;
    }
    case "json-viewer": {
      const s = settings as ControlSettingsBySlug["json-viewer"];
      const props = [
        formatExpressionProp("value", "value"),
        ...(s.collapsedDepth !== 1
          ? [formatNumberProp("collapsedDepth", s.collapsedDepth)]
          : []),
      ];
      return `${importLine(["JsonViewer"])}

const value = ${formatJsonValueForUsage()};

<JsonViewer${formatSelfClosing(props)}`;
    }
    case "statistic": {
      const s = settings as ControlSettingsBySlug["statistic"];
      const props = [
        formatStringProp("label", s.label),
        formatStringProp("value", s.value),
        ...(s.prefix ? [formatStringProp("prefix", s.prefix)] : []),
        ...(s.suffix ? [formatStringProp("suffix", s.suffix)] : []),
        ...(s.trendEnabled
          ? [
              formatStringProp("trend", s.trend),
              formatStringProp("trendLabel", s.trendLabel),
            ]
          : []),
      ];
      return `${importLine(["Statistic"])}\n\n<Statistic${formatSelfClosing(props)}`;
    }

    case "icon": {
      const s = settings as ControlSettingsBySlug["icon"];
      const props = [
        formatStringProp("name", s.name),
        ...(s.size !== "md" ? [formatStringProp("size", s.size)] : []),
        ...(s.tone !== "default" ? [formatStringProp("tone", s.tone)] : []),
        ...(s.labelEnabled ? [formatStringProp("label", s.label)] : []),
      ];
      return `${importLine(["Icon"])}\n\n<Icon${formatSelfClosing(props)}`;
    }
    case "icon-badge": {
      const s = settings as ControlSettingsBySlug["icon-badge"];

      if (s.showToolbarDemo) {
        return interactiveUsage({
          components: ["IconBadge"],
          state: [],
          jsx: formatIconBadgeToolbarUsage(s.size, s.tone, {
            count: s.count,
            iconName: s.iconName,
            label: s.label,
            max: s.max,
            showZero: s.showZero,
          }),
        });
      }

      const props = [
        formatStringProp("iconName", s.iconName),
        formatStringProp("label", s.label),
        ...(s.count ? [formatExpressionProp("count", String(s.count))] : []),
        ...(s.max !== 99 ? [formatExpressionProp("max", String(s.max))] : []),
        ...(s.size !== "md" ? [formatStringProp("size", s.size)] : []),
        ...(s.tone !== "muted" ? [formatStringProp("tone", s.tone)] : []),
        ...(s.urgency !== "standard"
          ? [formatStringProp("urgency", s.urgency)]
          : []),
        ...(s.showZero ? [formatBoolProp("showZero", true)] : []),
        formatExpressionProp("onClick", `() => console.log(${quote(s.label)})`),
      ];
      return `${importLine(["IconBadge"])}\n\n<IconBadge${formatSelfClosing(props)}`;
    }
    case "spinner": {
      const s = settings as ControlSettingsBySlug["spinner"];
      const props = [
        ...(s.size !== "md" ? [formatStringProp("size", s.size)] : []),
        ...(s.tone !== "accent" ? [formatStringProp("tone", s.tone)] : []),
        ...(s.label !== "Loading" ? [formatStringProp("label", s.label)] : []),
      ];
      return `${importLine(["Spinner"])}\n\n<Spinner${formatSelfClosing(props)}`;
    }
    case "clock": {
      const s = settings as ControlSettingsBySlug["clock"];
      const props = [
        ...(s.size !== "md" ? [formatStringProp("size", s.size)] : []),
        ...(s.showAnalog ? [] : [formatBoolProp("showAnalog", false)]),
        ...(s.showDigital ? [] : [formatBoolProp("showDigital", false)]),
        ...(s.showDate ? [] : [formatBoolProp("showDate", false)]),
      ];
      return `${importLine(["Clock"])}\n\n<Clock${formatSelfClosing(props)}`;
    }
    case "flip-clock": {
      const s = settings as ControlSettingsBySlug["flip-clock"];
      const props = [
        ...(s.size !== "md" ? [formatStringProp("size", s.size)] : []),
        ...(s.showSeconds ? [] : [formatBoolProp("showSeconds", false)]),
        ...(s.showFrames ? [formatBoolProp("showFrames", true)] : []),
        ...(s.showDate ? [] : [formatBoolProp("showDate", false)]),
      ];
      return `${importLine(["FlipClock"])}\n\n<FlipClock${formatSelfClosing(props)}`;
    }
    case "text-marquee": {
      const s = settings as ControlSettingsBySlug["text-marquee"];
      const props = [
        ...(s.direction !== "left" ? [formatStringProp("direction", s.direction)] : []),
        ...(s.speed !== 56 ? [formatExpressionProp("speed", String(s.speed))] : []),
        ...(s.gap !== 48 ? [formatExpressionProp("gap", String(s.gap))] : []),
        ...(s.pauseOnHover ? [] : [formatBoolProp("pauseOnHover", false)]),
        ...(s.fadeEdges ? [] : [formatBoolProp("fadeEdges", false)]),
        ...(s.surface ? [] : [formatBoolProp("surface", false)]),
      ];
      const openingProps = props.length ? `\n  ${props.join("\n  ")}\n` : "";
      return `${importLine(["TextMarquee"])}\n\n<TextMarquee${openingProps}>\n  ${s.text}\n</TextMarquee>`;
    }
    case "background-blobs": {
      const s = settings as ControlSettingsBySlug["background-blobs"];
      const colors = Array.from({ length: Math.max(1, Math.min(8, s.count)) }, (_, index) =>
        s.colors[index] ?? s.colors[index % s.colors.length],
      );
      const props = [
        formatStringProp("placement", s.placement),
        formatStringProp("size", s.size),
        formatBoolProp("animated", s.animated),
        formatNumberProp("blur", s.blur),
        formatNumberProp("brightness", s.brightness),
        formatNumberProp("count", s.count),
        formatExpressionProp("colors", JSON.stringify(colors)),
        formatBoolProp("padParent", s.padParent),
      ];
      return `${importLine(["BackgroundBlobs", "Panel", "Text"])}

<BackgroundBlobs${props.length ? `\n  ${props.join("\n  ")}\n` : ""}>
  <Panel
    title="Content inside the colour field"
    style={{ background: "var(--opus-glass-surface, var(--opus-panel))" }}
  >
    <Text>Place your page content inside BackgroundBlobs.</Text>
  </Panel>
</BackgroundBlobs>`;
    }
    case "text": {
      const s = settings as ControlSettingsBySlug["text"];
      const props = [
        ...(s.size !== 300 ? [formatExpressionProp("size", String(s.size))] : []),
        ...(s.weight !== 400 ? [formatExpressionProp("weight", String(s.weight))] : []),
        ...(s.padding !== "snug" ? [formatStringProp("padding", s.padding)] : []),
      ];
      return `${importLine(["Text"])}\n\n<Text${formatOpeningProps(props)}>\n  ${s.content}\n</Text>`;
    }
    case "heading": {
      const s = settings as ControlSettingsBySlug["heading"];
      const props = [
        ...(s.level !== 2 ? [formatExpressionProp("level", String(s.level))] : []),
        ...(s.size !== 300 ? [formatExpressionProp("size", String(s.size))] : []),
        ...(s.weight !== 700 ? [formatExpressionProp("weight", String(s.weight))] : []),
        ...(s.padding !== "snug" ? [formatStringProp("padding", s.padding)] : []),
      ];
      return `${importLine(["Heading"])}\n\n<Heading${formatOpeningProps(props)}>\n  ${s.content}\n</Heading>`;
    }
    case "portal": {
      const s = settings as ControlSettingsBySlug["portal"];
      return `${importLine(["Portal"])}\n\n<Portal${s.disabled ? " disabled" : ""}>\n  <div>{${JSON.stringify(s.message)}}</div>\n</Portal>`;
    }
    case "portal-host": {
      const s = settings as ControlSettingsBySlug["portal-host"];
      return `${importLine(["Portal", "PortalHost"])}\n\n<PortalHost id=${JSON.stringify(s.hostId)}>\n  <Portal>\n    <div>{${JSON.stringify(s.message)}}</div>\n  </Portal>\n</PortalHost>`;
    }
    case "visually-hidden": {
      const s = settings as ControlSettingsBySlug["visually-hidden"];
      return `${importLine(["VisuallyHidden"])}\n\n<VisuallyHidden>${s.text}</VisuallyHidden>`;
    }
    case "focus-trap": {
      const s = settings as ControlSettingsBySlug["focus-trap"];
      return `${importLine(["FocusTrap"])}\n\n<FocusTrap${s.active ? "" : " active={false}"}>\n  <button type="button">Focus me</button>\n</FocusTrap>`;
    }
    case "keyboard-shortcut": {
      const s = settings as ControlSettingsBySlug["keyboard-shortcut"];
      const keys = s.keys.split(/\\s*\\+\\s*|\\s+/).filter(Boolean);
      const props = [
        formatExpressionProp(
          "keys",
          JSON.stringify(keys.length ? keys : ["⌘", "K"]),
        ),
        ...(s.size !== "md" ? [formatStringProp("size", s.size)] : []),
      ];
      return `${importLine(["KeyboardShortcut"])}\n\n<KeyboardShortcut${formatSelfClosing(props)}`;
    }
    case "hotkey-manager": {
      const s = settings as ControlSettingsBySlug["hotkey-manager"];
      return `${importLine(["HotkeyManager", "useHotkey"])}\n\n<HotkeyManager enabled={${s.enabled}}>\n  {/* useHotkey({ id: "save", key: ${JSON.stringify(s.key)}, meta: true }, handler) */}\n  <p>Keyboard shortcuts are ${s.enabled ? "enabled" : "disabled"}.</p>\n</HotkeyManager>`;
    }
    case "copy-button": {
      const s = settings as ControlSettingsBySlug["copy-button"];
      const props = [
        formatStringProp("value", s.value),
        formatExpressionProp("onCopied", "() => console.log(\"copied\")"),
        ...(s.label !== "Copy" ? [formatStringProp("label", s.label)] : []),
        ...(s.copiedLabel !== "Copied"
          ? [formatStringProp("copiedLabel", s.copiedLabel)]
          : []),
      ];
      return `${importLine(["CopyButton"])}\n\n<CopyButton${formatSelfClosing(props)}`;
    }
    case "clipboard": {
      const s = settings as ControlSettingsBySlug["clipboard"];
      return `${importLine(["Clipboard", "CopyButton", "useClipboard"])}\n\n<Clipboard>\n  <CopyButton value=${quote(s.value)} />\n</Clipboard>`;
    }
    case "theme-provider": {
      const s = settings as ControlSettingsBySlug["theme-provider"];
      return `${importLine(["ThemeProvider"])}\n\n<ThemeProvider theme=${JSON.stringify(s.theme)}>\n  <div style={{ padding: 16 }}>Theme-aware content</div>\n</ThemeProvider>`;
    }
    case "theme-switcher": {
      const s = settings as ControlSettingsBySlug["theme-switcher"];
      return `${usageClientPrefix()}\n${importLine(["ThemeSwitcher"])}\n\nconst [theme, setTheme] = useState<"dark" | "light">(${JSON.stringify(s.theme)});\n\n<ThemeSwitcher label=${JSON.stringify(s.label)} value={theme} onChange={setTheme} />`;
    }
    case "resize-observer": {
      const s = settings as ControlSettingsBySlug["resize-observer"];
      return interactiveUsage({
        components: ["ResizeObserver"],
        state: [],
        jsx: `(
  <div data-fit-content="true">
    <ResizeObserver
      style={{
        boxSizing: "border-box",
        resize: "both",
        overflow: "auto",
        minWidth: 160,
        minHeight: 90,
        width: 240,
        height: 120,
        padding: 12,
        border: "1px dashed var(--opus-accent)",
        borderRadius: 12,
      }}
    >
      {(size) => (
        <>
          <div style={{ color: "var(--opus-muted)", marginBottom: 8 }}>${s.hint}</div>
          <strong>
            {size.width} × {size.height}
          </strong>
        </>
      )}
    </ResizeObserver>
  </div>
)`,
      });
    }
    case "intersection-observer": {
      const s = settings as ControlSettingsBySlug["intersection-observer"];
      return `${importLine(["IntersectionObserver"])}\n\n<IntersectionObserver threshold={${s.threshold}}>\n  {(visible) => <div>{visible ? "Visible" : "Hidden"}</div>}\n</IntersectionObserver>`;
    }

    case "sidebar":
    case "lab-sidebar": {
      const s = settings as ControlSettingsBySlug["sidebar"];
      const wrapped =
        (s.wrapInContainer ?? category === "labs") ||
        Boolean(s.height && s.height !== "auto");
      const sidebarProps = [
        ...(s.side !== "left" ? [formatStringProp("side", s.side)] : []),
        ...(s.collapsed ? [formatBoolProp("collapsed", true)] : []),
        ...(s.density !== "comfortable"
          ? [formatStringProp("density", s.density)]
          : []),
        formatStringProp("defaultActiveItem", s.activeItem),
        ...(s.showHeader
          ? [
              formatExpressionProp(
                "header",
                `<SidebarHeader title=${quote(s.headerTitle)} />`,
              ),
            ]
          : []),
        ...(s.showFooter ? [formatStringProp("footer", s.footerText)] : []),
        ...(s.footerPaddingBottom ? [formatBoolProp("footerPaddingBottom", true)] : []),
        ...(s.footerPaddingLeft ? [formatBoolProp("footerPaddingLeft", true)] : []),
        ...(s.footerPaddingRight ? [formatBoolProp("footerPaddingRight", true)] : []),
        ...(s.footerPaddingTop ? [formatBoolProp("footerPaddingTop", true)] : []),
        ...(s.persistState ? [formatBoolProp("persistState", true)] : []),
        ...(s.paddingBottom ? [formatBoolProp("paddingBottom", true)] : []),
        ...(s.paddingLeft ? [formatBoolProp("paddingLeft", true)] : []),
        ...(s.paddingRight ? [formatBoolProp("paddingRight", true)] : []),
        ...(s.paddingTop ? [formatBoolProp("paddingTop", true)] : []),
      ];
      const sidebarMarkup = `<Sidebar${formatSelfClosing([
        ...sidebarProps,
        formatExpressionProp("menu", "menu"),
        formatExpressionProp(
          "renderIcon",
          `(iconName) => <CatalogIcon iconName={iconName} />`,
        ),
        formatExpressionProp("onSelect", "handleMenuSelect"),
      ])}`;
      const sidebarContainerHeight =
        (s.height ?? "auto") !== "auto" ? ` height=${quote(s.height)}` : "";
      const returnMarkup = wrapped
        ? `<DashboardContentContainer data-component="sidebar"${sidebarContainerHeight} width="widget">
    ${sidebarMarkup
      .split("\n")
      .map((line) => (line ? `  ${line}` : line))
      .join("\n")}
  </DashboardContentContainer>`
        : sidebarMarkup
            .split("\n")
            .map((line) => (line ? `  ${line}` : line))
            .join("\n");
      return `${usageClientPrefix(false)}
${importLine([
  "CatalogIcon",
  ...(wrapped ? ["DashboardContentContainer"] : []),
  "Sidebar",
  "SidebarHeader",
])}

const handleMenuSelect = (item) => {
  console.log("Menu callback", item.label);
};

const handleItemSelect = (label) => {
  console.log("Item callback", label);
};

const menu = [
  {
    id: "overview",
    label: "Overview",
    icon: "grid-2",
    onSelect: () => handleItemSelect("Overview"),
  },
  {
    type: "group",
    id: "library-group",
    label: "Library",
    icon: "layer-group",
    defaultOpen: ${s.groupOpen},
    children: [
      {
        id: "library",
        label: "Components",
        icon: "cube",
        onSelect: () => handleItemSelect("Components"),
      },
      {
        id: "templates",
        label: "Templates",
        icon: "copy",
        onSelect: () => handleItemSelect("Templates"),
      },
      {
        id: "tokens",
        label: "Tokens",
        icon: "swatchbook",
        onSelect: () => handleItemSelect("Tokens"),
      },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: "gear",
    onSelect: () => handleItemSelect("Settings"),
  },
];

return (
  ${returnMarkup}
);`;
    }
    case "mega-menu": {
      const s = settings as ControlSettingsBySlug["mega-menu"];
      const previewMenu = buildMegaMenuPreviewConfig(s);
      const props = [
        formatExpressionProp("menus", "menus"),
        formatBoolProp("staticPanel", true),
        formatExpressionProp(
          "onFeaturedAction",
          "(featured, menu) => console.log(menu.id, featured.actionLabel)",
        ),
        formatExpressionProp("onSelect", "(item) => console.log(item.id)"),
        ...(s.density !== "comfortable"
          ? [formatStringProp("density", s.density)]
          : []),
        ...(s.closeOnOutside ? [] : [formatBoolProp("closeOnOutside", false)]),
        ...(s.closeOnEscape ? [] : [formatBoolProp("closeOnEscape", false)]),
      ];

      return `${importLine(["MegaMenu"])}

const menus = [
${formatMegaMenuMenusForUsage([previewMenu], { includeFeatured: s.featured })},
];

<MegaMenu${formatSelfClosing(props)}`;
    }
    case "top-navigation": {
      const s = settings as ControlSettingsBySlug["top-navigation"];
      const props = [
        formatExpressionProp("menus", "menus"),
        formatExpressionProp("activeMenu", "activeMenu"),
        ...(s.density !== "comfortable"
          ? [formatStringProp("density", s.density)]
          : []),
        ...(s.closeOnOutside ? [] : [formatBoolProp("closeOnOutside", false)]),
        ...(s.closeOnEscape ? [] : [formatBoolProp("closeOnEscape", false)]),
        ...(s.closeOnSelect ? [] : [formatBoolProp("closeOnSelect", false)]),
        ...(s.showShortcuts ? [] : [formatBoolProp("showShortcuts", false)]),
        formatExpressionProp("onActiveMenuChange", "setActiveMenu"),
        formatExpressionProp("onSelect", "handleSelect"),
      ];
      const navProps = props.map((prop) => `      ${prop}`).join("\n");
      const menusBlock = formatTopNavigationMenusForUsage(
        topNavigationDemoMenus,
        {
          showShortcuts: s.showShortcuts,
        },
      );

      return interactiveUsage({
        components: ["TopNavigation"],
        preamble: ["", "const menus = [", `${menusBlock},`, "];"],
        state: [
          `const [activeMenu, setActiveMenu] = useState<string | null>(${s.activeMenu === "none" ? "null" : quote(s.activeMenu)});`,
          "",
          "const handleSelect = (menuId: string, item: { id: string; label: string }) => {",
          "  console.log(`${menuId}: ${item.label}`);",
          "};",
        ],
        jsx: `<TopNavigation
${navProps}
/>`,
      });
    }
    case "markdown": {
      const s = settings as ControlSettingsBySlug["markdown"];
      return `${usageClientPrefix(false)}\n${importLine(["Markdown"])}\n\nconst notes = ${JSON.stringify(s.content)};\n\nreturn <Markdown${s.externalLinksInNewTab ? "" : " externalLinksInNewTab={false}"}>{notes}</Markdown>;`;
    }
    case "code-editor": {
      const s = settings as ControlSettingsBySlug["code-editor"];
      const props = [
        formatStringProp("ariaLabel", "Example code"),
        formatStringProp("language", s.language),
        formatNumberProp("height", Math.max(120, s.height)),
        ...(s.readOnly ? [formatBoolProp("readOnly", true)] : []),
        ...(s.showLineNumbers ? [] : [formatBoolProp("showLineNumbers", false)]),
        formatExpressionProp("value", "code"),
        formatExpressionProp("onChange", "setCode"),
      ];
      return interactiveUsage({
        components: ["Button", "CodeEditor"],
        state: [`const [code, setCode] = useState(${JSON.stringify(s.code)});`],
        jsx: `<CodeEditor${formatSelfClosing(props)}`,
      });
    }
    case "tree-table": {
      const s = settings as ControlSettingsBySlug["tree-table"];
      const expanded = s.expandedByDefault ? ` defaultExpandedIds={["documents"]}` : "";
      const sticky = s.stickyHeader ? " stickyHeader" : "";
      return `${usageClientPrefix(false)}\n${importLine(["TreeTable"])}\n\nconst nodes = [\n  {\n    id: "documents",\n    label: "Documents",\n    children: [{ id: "contracts", label: "Contracts" }],\n  },\n  { id: "archive", label: "Archive" },\n];\n\nconst columns = [\n  { id: "name", header: "Name", render: (node) => node.label },\n  { id: "updated", header: "Updated", render: () => "2h ago" },\n];\n\nreturn <TreeTable ariaLabel="Files" columns={columns} nodes={nodes} density=${quote(s.density)}${expanded}${sticky} />;`;
    }
    case "error-state": {
      const s = settings as ControlSettingsBySlug["error-state"];
      const props = [
        formatStringProp("status", s.status),
        formatStringProp("title", s.title),
        formatStringProp("description", s.description),
        ...(s.compact ? [formatBoolProp("compact", true)] : []),
        formatExpressionProp("actions", `<Button onClick={() => console.log("Retry")}>Retry</Button>`),
      ];
      return `${usageClientPrefix(false)}\n${importLine(["Button", "ErrorState"])}\n\nreturn (\n  <ErrorState${formatOpeningProps(props)}\n  />\n);`;
    }
    case "confirm-dialog": {
      const s = settings as ControlSettingsBySlug["confirm-dialog"];
      return interactiveUsage({
        components: ["Button", "ConfirmDialog"],
        state: [
          "const [open, setOpen] = useState(false);",
          `const [loading, setLoading] = useState(${s.loading});`,
        ],
        jsx: `<>
  <Button variant="${s.tone === "danger" ? "danger" : "primary"}" onClick={() => setOpen(true)}>${s.confirmLabel}</Button>
  <ConfirmDialog
    open={open}
    title=${quote(s.title)}
    description=${quote(s.description)}
    tone=${quote(s.tone)}
    loading={loading}
    confirmLabel=${quote(s.confirmLabel)}
    cancelLabel=${quote(s.cancelLabel)}
    onClose={() => setOpen(false)}
    onConfirm={() => {
      setLoading(true);
      window.setTimeout(() => {
        setLoading(false);
        setOpen(false);
      }, 900);
    }}
  />
</>`,
      });
    }
    case "bottom-sheet": {
      const s = settings as ControlSettingsBySlug["bottom-sheet"];
      return interactiveUsage({
        components: ["Button", "BottomSheet"],
        state: ["const [open, setOpen] = useState(false);"],
        jsx: `<>
  <Button onClick={() => setOpen(true)}>Open filters</Button>
  <BottomSheet
    open={open}
    title=${quote(s.title)}
    description=${quote(s.description)}
    size=${quote(s.size)}
    ${s.showHandle ? "" : "showHandle={false}"}
    onClose={() => setOpen(false)}
  >
    <p>Sheet content goes here.</p>
  </BottomSheet>
</>`,
      });
    }
    case "overflow-toolbar": {
      const s = settings as ControlSettingsBySlug["overflow-toolbar"];
      return `${usageClientPrefix(false)}\n${importLine(["Button", "OverflowToolbar"])}\n\nreturn (\n  <div style={{ width: "min(360px, 100%)" }}>\n    <OverflowToolbar label=${quote(s.label)} moreLabel=${quote(s.moreLabel)} gap={${Math.max(0, s.gap)}}>\n      <Button size="sm" variant="secondary">Share</Button>\n      <Button size="sm" variant="secondary">Export</Button>\n      <Button size="sm" variant="secondary">Duplicate</Button>\n      <Button size="sm">Publish</Button>\n    </OverflowToolbar>\n  </div>\n);`;
    }
    case "async-multi-select": {
      const s = settings as ControlSettingsBySlug["async-multi-select"];
      const props = [
        formatStringProp("id", "reviewers"),
        ...fieldProps(s),
        formatStringProp("placeholder", s.placeholder),
        formatExpressionProp("value", "reviewers"),
        formatExpressionProp("defaultOptions", "people"),
        formatNumberProp("debounceMs", s.debounceMs),
        formatNumberProp("minQueryLength", s.minQueryLength),
        ...(s.maxEnabled ? [formatNumberProp("max", Math.max(1, s.max))] : []),
        formatExpressionProp(
          "loadOptions",
          "async (query) => people.filter((person) => person.label.toLowerCase().includes(query.toLowerCase()))",
        ),
        formatExpressionProp("onChange", "setReviewers"),
      ];
      return interactiveUsage({
        components: ["AsyncMultiSelectField"],
        preamble: [`const people = [\n  { label: "Emma Davis", value: "emma" },\n  { label: "Michael Brown", value: "michael" },\n  { label: "Olivia Wilson", value: "olivia" },\n];`],
        state: ["const [reviewers, setReviewers] = useState<{ label: string; value: string }[]>([]);"],
        jsx: `<AsyncMultiSelectField${formatSelfClosing(props)}`,
      });
    }
    default:
      return "";
  }
}

export function generateFullUsageCode(
  slug: ControlSlug,
  settings: ControlSettings,
  category?: ComponentCategory,
) {
  // Callers may hold a partial settings object (tests, deep links); fill the
  // gaps from the catalogue defaults so generated JSX never contains undefined.
  const content = generateUsageCodeContent(
    slug,
    { ...getDefaultSettings(slug), ...settings } as ControlSettings,
    category,
  );
  if (/export\s+default\s+function/.test(content.trim())) {
    return content.trim();
  }

  return formatFullUsageComponent(content);
}

export function generatePlaygroundSeedCode(
  slug: ControlSlug,
  settings: ControlSettings,
  category?: ComponentCategory,
) {
  return generateFullUsageCode(slug, settings, category);
}

export function generateUsageCode(
  slug: ControlSlug,
  settings: ControlSettings,
  category?: ComponentCategory,
) {
  const full = generateFullUsageCode(slug, settings, category);
  return {
    ...splitUsageCode(full),
    full,
  };
}
