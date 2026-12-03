import type {
  AccordionGroupType,
  AvatarShape,
  AvatarSize,
  BadgeSize,
  BadgeTone,
  BadgeVariant,
  ButtonVariant,
  ChartPalette,
  ChartVariant,
  ChipInputPreset,
  ChipInputVariant,
  ChoiceControlSize,
  ChoiceShape,
  DescriptionListLayout,
  DialogActionSet,
  DividerOrientation,
  DividerTone,
  DrawerSide,
  DropdownMenuPlacement,
  FieldMode,
  ImageThumbnailSize,
  InputControlSize,
  LabelPosition,
  ModalSize,
  ModelThumbnailSize,
  PopoverPlacement,
  SidebarSide,
  SkeletonAnimation,
  SkeletonVariant,
  AlertStatus,
  StatisticTrend,
  SurfaceDensity,
  SurfaceTone,
  TableDensity,
  TabsOrientation,
  TabsVariant,
  Theme,
  ToastHorizontalPosition,
  ToastVerticalPosition,
} from "opus-react";
import type {
  SectionColumns,
  SectionGap,
  SectionSidebar,
  SectionSidebarRatio,
  SectionStackBelow,
} from "@/lib/layout/sectionLayout";
import type { BuildersControlSlug } from "./buildersCatalog";
import type { ChartControlSlug } from "./chartCatalog";
import type { DashboardControlSlug } from "./dashboardCatalog";
import type {
  DashboardPreviewLayout,
  DashboardSectionHeight,
  DashboardSectionWidth,
} from "./dashboardPreview";
import type { LabsControlSlug } from "./labsCatalog";
import type { GamesControlSlug } from "./gamesCatalog";
import type { SystemControlSlug } from "./systemCatalog";
import type { LayoutControlSlug } from "./layoutCatalog";
import type { NavigationExtrasControlSlug } from "./navigationExtrasCatalog";
import type { TilesControlSlug } from "./tilesCatalog";

export type FontAwesomeIconName = string;

export type ControlSlug =
  | "button"
  | "submit-button"
  | "reset-button"
  | "checkbox"
  | "switch"
  | "radio-group"
  | "chip-input"
  | "list-field"
  | "choice-chips"
  | "color-picker"
  | "date-picker"
  | "time-picker"
  | "datetime-picker"
  | "month-picker"
  | "week-picker"
  | "email-input"
  | "url-input"
  | "search-input"
  | "search-box"
  | "file-upload"
  | "image-crop-upload"
  | "hidden-input"
  | "number-input"
  | "password-input"
  | "range-slider"
  | "select"
  | "text-input"
  | "textarea"
  | "note-composer"
  | "rich-text-field"
  | "filter-select"
  | "multi-select"
  | "transfer-list"
  | "password-strength-field"
  | "rating-input"
  | "segmented-control"
  | "form-wizard"
  | "async-select"
  | "async-multi-select"
  | "save-state-indicator"
  | "editable-data-table"
  | "bulk-action-bar"
  | "file-manager"
  | "audit-log"
  | "upload-queue"
  | "virtual-list"
  | "infinite-selectable-list"
  | "product-tour"
  | "mention-input"
  | "recurrence-editor"
  | "time-range-picker"
  | "signature-pad"
  | "diff-viewer"
  | "markdown"
  | "code-editor"
  | "slider-range"
  | "otp-input"
  | "date-range-picker"
  | "combobox"
  | "currency-input"
  | "currency-select"
  | "masked-input"
  | "multi-file-upload"
  | "checkbox-group"
  | "form-validation-summary"
  | "phone-number-input"
  | "country-picker"
  | "language-picker"
  | "tree-select"
  | "cascader"
  | "theme-toggle"
  | "accent-color-picker"
  | "colour-clouds"
  | "icon-picker"
  | "emoji-picker"
  | "tooltip"
  | "dialog"
  | "confirm-dialog"
  | "drawer"
  | "bottom-sheet"
  | "dropdown-menu"
  | "context-menu"
  | "modal"
  | "popover"
  | "command-palette"
  | "alert"
  | "toast"
  | "cookie-consent"
  | "tabs"
  | "card"
  | "panel"
  | "section"
  | "table"
  | "data-grid"
  | "overflow-toolbar"
  | "skeleton"
  | "error-state"
  | "carousel"
  | "video-player"
  | "audio-player"
  | "lightbox"
  | "image-thumbnail"
  | "image-gallery"
  | "model-viewer"
  | "model-lightbox"
  | "model-thumbnail"
  | "model-gallery"
  | "accordion"
  | "accordion-group"
  | "show-more"
  | "chat-bubble"
  | "text"
  | "heading"
  | "empty-state"
  | "badge"
  | "avatar"
  | "avatar-group"
  | "list"
  | "description-list"
  | "divider"
  | "content-timeline"
  | "tree-menu"
  | "tree-view"
  | "tree-table"
  | "masonry-grid"
  | "property-grid"
  | "map"
  | BuildersControlSlug
  | LayoutControlSlug
  | NavigationExtrasControlSlug
  | TilesControlSlug
  | "json-viewer"
  | "statistic"
  | "icon"
  | "icon-badge"
  | "spinner"
  | "clock"
  | "flip-clock"
  | "text-marquee"
  | "background-blobs"
  | "portal"
  | "portal-host"
  | "visually-hidden"
  | "focus-trap"
  | "keyboard-shortcut"
  | "hotkey-manager"
  | "copy-button"
  | "clipboard"
  | "theme-provider"
  | "theme-switcher"
  | "resize-observer"
  | "intersection-observer"
  | "sidebar"
  | "mega-menu"
  | "top-navigation"
  | ChartControlSlug
  | DashboardControlSlug
  | GamesControlSlug
  | LabsControlSlug
  | SystemControlSlug;

export type ComponentCategory =
  "content" | "dashboard" | "forms" | "games" | "graphs" | "labs" | "overlays" | "system";

export type BaseFieldSettings = {
  mode: FieldMode;
  labelPosition: LabelPosition;
  radius: ControlRadius;
  transparency: "none" | "standard" | "glass";
  gradient: boolean;
  label: string;
  errorEnabled: boolean;
  error: string;
  helpEnabled: boolean;
  help: string;
  required: boolean;
  size: InputControlSize;
};

export type ControlRadius = "none" | "minimal" | "standard" | "medium" | "large" | "full";

export type NativeInputSettings = {
  autoCapitalize: "none" | "off" | "on" | "sentences" | "words" | "characters";
  autoComplete: string;
  autoCorrect: boolean;
  autoFocus: boolean;
  disabled: boolean;
  enterKeyHint: "" | "enter" | "done" | "go" | "next" | "previous" | "search" | "send";
  inputMode: "" | "none" | "text" | "decimal" | "numeric" | "tel" | "search" | "email" | "url";
  name: string;
  readOnly: boolean;
  spellCheck: boolean;
};

export type ValueFieldSettings = BaseFieldSettings & NativeInputSettings & {
  value: string;
  placeholder?: string;
  placeholderEnabled?: boolean;
};

export type TextInputSettings = BaseFieldSettings & NativeInputSettings & {
  value: string;
  placeholder: string;
  placeholderEnabled: boolean;
};

export type SearchBoxSettings = BaseFieldSettings & { value: string; categories: string; category: string; placeholder: string; searchLabel: string; showLabel: boolean };

export type TextareaSettings = BaseFieldSettings & NativeInputSettings & {
  value: string;
  maxCharsEnabled: boolean;
  maxChars: number;
  placeholder: string;
  placeholderEnabled: boolean;
};

export type NoteComposerSettings = {
  placeholder: string;
  saveButtonLabel: string;
  showAttach: boolean;
  showEmoji: boolean;
  showMention: boolean;
  value: string;
};

export type RichTextFieldSettings = BaseFieldSettings & {
  value: string;
  placeholder: string;
  placeholderEnabled: boolean;
  minHeight: number;
};

export type SelectSettings = BaseFieldSettings & {
  value: string;
  options: string;
};

export type RadioGroupSettings = BaseFieldSettings & {
  value: string;
  shape: ChoiceShape;
  size: ChoiceControlSize;
  optionErrorsEnabled: boolean;
  optionError: string;
};

export type ChipInputSettings = BaseFieldSettings & {
  value: string[];
  placeholder: string;
  placeholderEnabled: boolean;
  variant: ChipInputVariant;
  preset: ChipInputPreset;
  disabled: boolean;
  readOnly: boolean;
};

export type ListFieldSettings = BaseFieldSettings & {
  value: string[];
  placeholder: string;
  placeholderEnabled: boolean;
  disabled: boolean;
  readOnly: boolean;
};

export type ChoiceChipsSettings = BaseFieldSettings & {
  disabled: boolean;
  options: string;
  selectionMode: "multiple" | "single";
  value: string[];
  variant: "filled" | "outlined" | "soft" | "glass";
};

export type CheckboxSettings = BaseFieldSettings & {
  checked: boolean;
  shape: ChoiceShape;
  size: ChoiceControlSize;
};

export type SwitchSettings = BaseFieldSettings & {
  checked: boolean;
};

export type RangeSettings = BaseFieldSettings & {
  value: number;
  min: number;
  max: number;
  step: number;
};

export type SliderRangeSettings = BaseFieldSettings & {
  value: [number, number];
  min: number;
  max: number;
  step: number;
};

export type OtpInputSettings = BaseFieldSettings & {
  autoFocus: boolean;
  length: number;
  value: string;
};

export type DateRangeSettings = BaseFieldSettings & { from: string; to: string };
export type ComboboxSettings = BaseFieldSettings & { options: string; placeholder: string; value: string };
export type CurrencyInputSettings = BaseFieldSettings & { currency: string; value: number };
export type CurrencySelectSettings = BaseFieldSettings & { value: string; placeholder: string; placeholderEnabled: boolean; searchPlaceholder: string };
export type MaskedInputSettings = BaseFieldSettings & { mask: string; placeholder: string; value: string };
export type MultiFileUploadSettings = BaseFieldSettings & { fileNames: string; maxFiles: number };
export type CheckboxGroupSettings = BaseFieldSettings & { options: string; value: string[] };
export type FormValidationSettings = { showErrors: boolean; title: string };

export type MultiSelectSettings = BaseFieldSettings & {
  value: string[];
  options: string;
};

export type FilterSelectSettings = BaseFieldSettings & {
  value: string[];
};

export type TransferListSettings = BaseFieldSettings & {
  available: string;
  selected: string[];
};

export type PasswordStrengthSettings = BaseFieldSettings & {
  value: string;
  showRequirements: boolean;
};

export type RatingInputSettings = BaseFieldSettings & {
  value: number;
  max: number;
  variant: "stars" | "hearts" | "numeric";
};

export type SegmentedControlSettings = BaseFieldSettings & {
  value: string;
  options: string;
};

export type FormWizardSettings = {
  activeStep: number;
  allowStepNavigation: boolean;
  orientation: "horizontal" | "vertical";
  showCancel: boolean;
  showDescriptions: boolean;
};

export type AsyncSelectSettings = BaseFieldSettings & {
  debounceMs: number;
  minQueryLength: number;
};

export type AsyncMultiSelectSettings = BaseFieldSettings & {
  debounceMs: number;
  minQueryLength: number;
  maxEnabled: boolean;
  max: number;
  placeholder: string;
};

export type ProductTourSettings = {
  startOpen: boolean;
  startStep: number;
};

export type MentionInputSettings = BaseFieldSettings & {
  placeholder: string;
  placeholderEnabled: boolean;
  disabled: boolean;
};

export type RecurrenceEditorSettings = {
  frequency: "daily" | "weekly" | "monthly" | "yearly";
  interval: number;
};

export type TimeRangePickerSettings = {
  label: string;
  start: string;
  end: string;
  step: number;
  radius: ControlRadius;
  transparency: "none" | "standard" | "glass";
  required: boolean;
};

export type SignaturePadSettings = {
  width: number;
  height: number;
  disabled: boolean;
};

export type DiffViewerSettings = {
  defaultView: "split" | "unified";
  heading: string;
  showViewToggle: boolean;
  beforeLabel: string;
  afterLabel: string;
};

export type MarkdownSettings = {
  content: string;
  externalLinksInNewTab: boolean;
};

export type CodeEditorSettings = {
  code: string;
  height: number;
  language: "javascript" | "jsx" | "text" | "tsx" | "typescript";
  readOnly: boolean;
  showLineNumbers: boolean;
};

export type TreeTableSettings = {
  density: "compact" | "comfortable" | "standard";
  expandedByDefault: boolean;
  stickyHeader: boolean;
};

export type ErrorStateSettings = {
  compact: boolean;
  description: string;
  status: "error" | "forbidden" | "not-found" | "offline" | "warning";
  title: string;
};

export type ConfirmDialogSettings = {
  cancelLabel: string;
  confirmLabel: string;
  description: string;
  loading: boolean;
  title: string;
  tone: "danger" | "default";
};

export type BottomSheetSettings = {
  description: string;
  showHandle: boolean;
  size: "content" | "full" | "half";
  title: string;
};

export type OverflowToolbarSettings = {
  gap: number;
  label: string;
  moreLabel: string;
};

export type SaveStateIndicatorSettings = {
  state: "idle" | "saving" | "saved" | "error";
  showLastSaved: boolean;
};

export type EditableDataTableSettings = { selectable: boolean; rowCount: number };
export type BulkActionBarSettings = { selectedCount: number; destructiveAction: boolean };
export type FileManagerSettings = { view: "grid" | "list"; entryCount: number };
export type AuditLogSettings = { entryCount: number };
export type UploadQueueSettings = { itemCount: number; maxVisible: number };

export type PhoneNumberInputSettings = BaseFieldSettings & {
  value: string;
  countryCode: string;
};

export type CountryPickerSettings = BaseFieldSettings & {
  value: string;
  placeholder: string;
  placeholderEnabled: boolean;
  searchPlaceholder: string;
};

export type LanguagePickerSettings = {
  label: string;
  compact: boolean;
  searchable: boolean;
};

export type TreeSelectSettings = BaseFieldSettings & {
  value: string | null;
};

export type CascaderSettings = BaseFieldSettings & {
  value: string[];
};

export type NumberInputSettings = BaseFieldSettings & {
  value: number;
  min: number;
  max: number;
  step: number;
};

export type FileUploadSettings = BaseFieldSettings & {
  fileName: string;
};

export type ImageCropUploadSettings = BaseFieldSettings & {
  changeButtonLabel: string;
  cropButtonLabel: string;
  maxZoom: number;
  minZoom: number;
  outputSize: number;
  uploadLabel: string;
  value: string;
  viewportSize: number;
  zoomLabel: string;
  zoomStep: number;
};

export type ColorPickerSettings = BaseFieldSettings & {
  value: string;
};

export type HiddenInputSettings = {
  help: string;
  helpEnabled: boolean;
  label: string;
  labelPosition: LabelPosition;
  mode: FieldMode;
  name: string;
  required: boolean;
  value: string;
};

export type ButtonSettings = {
  variant: ButtonVariant;
  label: string;
  disabled: boolean;
  size: InputControlSize;
};

export type ThemeToggleSettings = {
  mode: FieldMode;
  labelPosition: LabelPosition;
  label: string;
  helpEnabled: boolean;
  help: string;
  value: Theme;
};

export type AccentColorPickerSettings = {
  mode: FieldMode;
  labelPosition: LabelPosition;
  label: string;
  helpEnabled: boolean;
  help: string;
  secondaryValue?: string;
  value: string;
};

export type ColourCloudsSettings = {
  compact: boolean;
  label: string;
  open: boolean;
  showReset: boolean;
  /** JSON designation: `{ "clouds": [ { "color": "#…", "secondary": "#…" } ] }` — up to 5. */
  cloudsJson: string;
};

export type IconPickerSettings = {
  mode: FieldMode;
  labelPosition: LabelPosition;
  label: string;
  helpEnabled: boolean;
  help: string;
  value: string;
};

export type EmojiPickerSettings = {
  closeOnEscape: boolean;
  closeOnOutside: boolean;
  lastSelected: string;
  open: boolean;
  placement: "bottom" | "top";
  searchPlaceholder: string;
};

export type TooltipSettings = {
  content: string;
  demoLabel: string;
};

export type AlertSettings = {
  status: AlertStatus;
  title: string;
  description: string;
  dismissible: boolean;
  iconFlagged: boolean;
};

export type DialogSettings = {
  actionSet: DialogActionSet;
  status: AlertStatus;
  title: string;
  description: string;
  dismissOnBackdrop: boolean;
  dismissOnEscape: boolean;
  open: boolean;
};

export type ModalSettings = {
  title: string;
  description: string;
  content: string;
  contentType: "html" | "form";
  size: ModalSize;
  dismissOnBackdrop: boolean;
  dismissOnEscape: boolean;
  closeButton: boolean;
  footerActions: boolean;
  open: boolean;
};

export type DrawerSettings = {
  title: string;
  description: string;
  content: string;
  contentType: "html" | "form";
  side: DrawerSide;
  dismissOnBackdrop: boolean;
  dismissOnEscape: boolean;
  closeButton: boolean;
  footerActions: boolean;
  open: boolean;
};

export type PopoverSettings = {
  title: string;
  content: string;
  contentType: "html" | "form";
  placement: PopoverPlacement;
  closeOnOutside: boolean;
  closeOnEscape: boolean;
  showArrow: boolean;
  open: boolean;
};

export type DropdownMenuSettings = {
  placement: DropdownMenuPlacement;
  closeOnSelect: boolean;
  closeOnOutside: boolean;
  closeOnEscape: boolean;
  showIcons: boolean;
  showDestructive: boolean;
  showDisabled: boolean;
  showPointer: boolean;
  triggerGap: number;
  open: boolean;
};

export type ContextMenuSettings = {
  closeOnSelect: boolean;
  closeOnOutside: boolean;
  closeOnEscape: boolean;
  showIcons: boolean;
  showDestructive: boolean;
  showDisabled: boolean;
  open: boolean;
  targetLabel: string;
};

export type CommandPaletteSettings = {
  closeOnSelect: boolean;
  dismissOnBackdrop: boolean;
  dismissOnEscape: boolean;
  emptyMessage: string;
  open: boolean;
  placeholder: string;
  showDescriptions: boolean;
  showEmptyResults: boolean;
  showGroups: boolean;
  showShortcuts: boolean;
};

export type ToastSettings = {
  status: AlertStatus;
  title: string;
  description: string;
  descriptionEnabled: boolean;
  dismissible: boolean;
  autoDismissEnabled: boolean;
  positionVertical: ToastVerticalPosition;
  positionHorizontal: ToastHorizontalPosition;
};

export type CookieConsentSettings = {
  acceptLabel: string;
  description: string;
  dismissible: boolean;
  policyHref: string;
  policyLabel: string;
  placement: "bottom-left" | "bottom-right" | "bottom";
  rejectLabel: string;
  showPolicyLink: boolean;
  showRejectButton: boolean;
  title: string;
};

export type AccordionSettings = {
  title: string;
  content: string;
  defaultOpen: boolean;
  disabled: boolean;
};

export type TabsSettings = {
  activeValue: string;
  disabledSecond: boolean;
  fitted: boolean;
  orientation: TabsOrientation;
  variant: TabsVariant;
};

export type CardSettings = {
  title: string;
  eyebrow: string;
  content: string;
  tone: SurfaceTone;
  density: SurfaceDensity;
  media: boolean;
  footerActions: boolean;
};

export type PanelSettings = {
  title: string;
  description: string;
  content: string;
  tone: SurfaceTone;
  density: SurfaceDensity;
  divided: boolean;
  bordered: boolean;
  footer: string;
};

export type SectionSettings = {
  title: string;
  description: string;
  sidebar: SectionSidebar;
  columns: SectionColumns;
  gap: SectionGap;
  stackBelow: SectionStackBelow;
  sidebarRatio: SectionSidebarRatio;
  sidebarTitle: string;
  sidebarContent: string;
  columnOneTitle: string;
  columnOneContent: string;
  columnTwoTitle: string;
  columnTwoContent: string;
  columnThreeTitle: string;
  columnThreeContent: string;
  columnFourTitle: string;
  columnFourContent: string;
  columnFiveTitle: string;
  columnFiveContent: string;
};

export type TableSettings = {
  caption: string;
  density: TableDensity;
  striped: boolean;
  bordered: boolean;
  showCaption: boolean;
  showEmpty: boolean;
  numericColumn: boolean;
};

export type DataGridLayoutSetting = "flat" | "grouped" | "tree" | "pivot";

export type DataGridSettings = {
  caption: string;
  columnManager: boolean;
  savedViews: boolean;
  density: TableDensity;
  striped: boolean;
  bordered: boolean;
  filterable: boolean;
  resizable: boolean;
  rowHeaderResizable: boolean;
  q1Q2Resizable: boolean;
  q1Q2SortFilter: boolean;
  sortable: boolean;
  stickyHeader: boolean;
  stickyFirstColumn: boolean;
  numericColumns: boolean;
  layout: DataGridLayoutSetting;
  masterDetail: boolean;
  virtualized: boolean;
  infiniteScroll: boolean;
  saveState: boolean;
};

export type SkeletonSettings = {
  animation: SkeletonAnimation;
  lines: number;
  variant: SkeletonVariant;
};

export type ChartSettings = {
  title: string;
  variant: ChartVariant;
  palette: ChartPalette;
  height: number;
  maximise: boolean;
  previewLayout: "single" | "split";
  showAxis: boolean;
  showGrid: boolean;
  showLegend: boolean;
  showValues: boolean;
  xAxisLabel: string;
  yAxisLabel: string;
  highlightLabel: string;
};

export type StatCardTrend = "up" | "down";

export type StatCardSettings = {
  change: string;
  density: SurfaceDensity;
  icon: FontAwesomeIconName;
  label: string;
  previewLayout: DashboardPreviewLayout;
  showChange: boolean;
  trend: StatCardTrend;
  value: string;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type GaugeFooterItem = {
  color?: string;
  label: string;
  trend?: StatCardTrend;
  value: string;
};

export type GaugeTrackTone = "neutral" | "soft" | "contrast" | "palette";
export type GaugeValueTone =
  "palette" | "accent" | "red" | "orange" | "blue" | "green";

export type GaugeSettings = {
  change: string;
  changeTrend: StatCardTrend;
  density: SurfaceDensity;
  footerMetricCount: number;
  palette: ChartPalette;
  previewLayout: DashboardPreviewLayout;
  subtitle: string;
  summary: string;
  title: string;
  trackTone: GaugeTrackTone;
  valueTone: GaugeValueTone;
  variant: "full" | "half";
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type SparklineSettings = {
  label: string;
  palette: ChartPalette;
  previewLayout: DashboardPreviewLayout;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type ProgressRingSettings = {
  label: string;
  max: number;
  previewLayout: DashboardPreviewLayout;
  value: number;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type ProgressBarSettings = {
  label: string;
  max: number;
  previewLayout: DashboardPreviewLayout;
  value: number;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type SpeedometerSettings = {
  label: string;
  max: number;
  previewLayout: DashboardPreviewLayout;
  value: number;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type MetricTileSettings = {
  icon: FontAwesomeIconName;
  label: string;
  previewLayout: DashboardPreviewLayout;
  showSparkline: boolean;
  value: string;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type MapSettings = {
  interactive: boolean;
  latitude: number;
  longitude: number;
  markerCount: number;
  previewLayout: DashboardPreviewLayout;
  showAttribution: boolean;
  showAddress: boolean;
  showCoordinates: boolean;
  showGeolocate: boolean;
  showHotspots: boolean;
  showNavigation: boolean;
  showSearch: boolean;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
  zoom: number;
};

export type PipelineOverviewSettings = {
  closingValue: string;
  negotiationValue: string;
  period: string;
  previewLayout: DashboardPreviewLayout;
  proposalValue: string;
  qualificationValue: string;
  stageCount: string;
  title: string;
  totalLabel: string;
  totalValue: string;
  width: DashboardSectionWidth;
  wonValue: string;
  wrapInContainer?: boolean;
};

export type DealsOverTimeSettings = {
  maxValue: string;
  palette: "blue" | "purple";
  period: string;
  previewLayout: DashboardPreviewLayout;
  title: string;
  valueLabel: string;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type DashboardListWidgetSettings = {
  footerLabel: string;
  previewLayout: DashboardPreviewLayout;
  title: string;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type DashboardListColumnsLayout = "row" | "stacked";

export type ErrorPageSettings = Record<string, unknown>;

export type AppSetupSettings = {
  accent: string;
  accentSecondary: string;
  baseColor: string;
  fontFamily: string;
  theme: "dark" | "light";
  tileAccent: string;
  tileAccentSecondary: string;
};

export type DashboardListColumnsSettings = {
  checkboxSize: ChoiceControlSize;
  layout: DashboardListColumnsLayout;
  previewLayout: DashboardPreviewLayout;
  recentActivityFooterLabel: string;
  recentActivityTitle: string;
  topPerformingUsersFooterLabel: string;
  topPerformingUsersTitle: string;
  upcomingTasksFooterLabel: string;
  upcomingTasksTitle: string;
  width: DashboardSectionWidth;
};

export type NotesActivitySettings = {
  activeTab: "notes" | "activities" | "documents" | "additional";
  addNoteButtonLabel: string;
  addNoteModalDescription: string;
  addNoteModalTitle: string;
  activityFooterLabel: string;
  composerPlaceholder: string;
  density: SurfaceDensity;
  height: DashboardSectionHeight;
  notesFooterLabel: string;
  previewLayout: DashboardPreviewLayout;
  saveButtonLabel: string;
  tabsVariant: TabsVariant;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type CompanyNotesSettings = {
  activeTab: "notes" | "activities" | "contacts" | "documents";
  addNoteButtonLabel: string;
  addNoteModalDescription: string;
  addNoteModalTitle: string;
  activityFooterLabel: string;
  composerPlaceholder: string;
  density: SurfaceDensity;
  height: DashboardSectionHeight;
  notesFooterLabel: string;
  previewLayout: DashboardPreviewLayout;
  saveButtonLabel: string;
  tabsVariant: TabsVariant;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type UpcomingTasksSettings = DashboardListWidgetSettings & {
  checkboxSize: ChoiceControlSize;
};
export type RecentActivitySettings = DashboardListWidgetSettings;
export type TopPerformingUsersSettings = DashboardListWidgetSettings;

export type UserProfileWidgetSettings = {
  avatarSize: AvatarSize;
  menuItemsJson: string;
  name: string;
  photoUploadChangeButtonLabel: string;
  photoUploadCropButtonLabel: string;
  photoUploadDescription: string;
  photoUploadEnabled: boolean;
  photoUploadLabel: string;
  photoUploadMenuItemId: string;
  photoUploadMaxZoom: number;
  photoUploadMinZoom: number;
  photoUploadOutputSize: number;
  photoUploadTitle: string;
  photoUploadUploadLabel: string;
  photoUploadViewportSize: number;
  photoUploadZoomLabel: string;
  photoUploadZoomStep: number;
  previewLayout: DashboardPreviewLayout;
  role: string;
  src: string;
  srcEnabled: boolean;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type ProfilePhotoUploadWidgetSettings = {
  changeButtonLabel: string;
  cropButtonLabel: string;
  label: string;
  maxZoom: number;
  minZoom: number;
  outputSize: number;
  previewLayout: DashboardPreviewLayout;
  title: string;
  uploadLabel: string;
  value: string;
  viewportSize: number;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
  zoomLabel: string;
  zoomStep: number;
};

export type DashboardContentContainerSettings = {
  height: DashboardSectionHeight;
  paddingBottom: boolean;
  paddingLeft: boolean;
  paddingRight: boolean;
  paddingTop: boolean;
  previewLayout: DashboardPreviewLayout;
  title: string;
  width: DashboardSectionWidth;
};

export type StatusIndicatorSettings = {
  label: string;
  previewLayout: DashboardPreviewLayout;
  status: "error" | "neutral" | "success" | "warning";
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type TrendBadgeSettings = {
  direction: StatCardTrend;
  previewLayout: DashboardPreviewLayout;
  value: string;
  width: DashboardSectionWidth;
  wrapInContainer?: boolean;
};

export type CarouselSettings = {
  initialIndex: number;
  loop: boolean;
  showCaptions: boolean;
  showPips: boolean;
};

export type VideoPlayerSettings = {
  autoPlay: boolean;
  initialIndex: number;
  loop: boolean;
  loopPlaylist: boolean;
  muted: boolean;
  persistOnNavigation: boolean;
  showTitle: boolean;
};

export type AudioPlayerSettings = {
  autoPlay: boolean;
  initialIndex: number;
  loop: boolean;
  loopPlaylist: boolean;
  showArtwork: boolean;
};

export type LightboxSettings = {
  dismissOnBackdrop: boolean;
  dismissOnEscape: boolean;
  showCaptions: boolean;
  triggerLabel: string;
};

export type ImageThumbnailSettings = {
  openInLightbox: boolean;
  showCaption: boolean;
  size: ImageThumbnailSize;
};

export type ImageGallerySettings = {
  columns: 2 | 3 | 4;
  showCaptions: boolean;
  thumbnailSize: ImageThumbnailSize;
};

export type ModelViewerSettings = {
  autoRotate: boolean;
  cameraControls: boolean;
  showCaption: boolean;
};

export type ModelLightboxSettings = {
  dismissOnBackdrop: boolean;
  dismissOnEscape: boolean;
  showCaption: boolean;
  triggerLabel: string;
};

export type ModelThumbnailSettings = {
  openInLightbox: boolean;
  showCaption: boolean;
  size: ModelThumbnailSize;
};

export type ModelGallerySettings = {
  columns: 2 | 3 | 4;
  showCaptions: boolean;
  thumbnailSize: ModelThumbnailSize;
};

export type AccordionGroupSettings = {
  type: AccordionGroupType;
  collapsible: boolean;
  defaultOpenFirst: boolean;
  itemOneTitle: string;
  itemOneContent: string;
  itemTwoTitle: string;
  itemTwoContent: string;
  itemThreeTitle: string;
  itemThreeContent: string;
};

export type ShowMoreSettings = {
  content: string;
  maxLines: number;
  showMoreLabel: string;
  showLessLabel: string;
  defaultExpanded: boolean;
};

export type ChatBubbleSettings = {
  alignment: "left" | "right";
  avatarImage: string;
  avatarName: string;
  background: string;
  darkBackground: string;
  betweenMessage: string;
  codeMessage: string;
  content: string;
  firstMessage: string;
  maxLines: number;
  lightBackground: string;
  showAvatarImage: boolean;
  showAvatar: boolean;
  showMore: boolean;
  showLessLabel: string;
  showMoreLabel: string;
  time: string;
};

export type ChatConversationSettings = {
  leftAvatarImage: string;
  leftAvatarName: string;
  leftBackground: string;
  leftFirstMessage: string;
  leftReplyMessage: string;
  leftTime: string;
  rightAvatarImage: string;
  rightAvatarName: string;
  rightBackground: string;
  rightCodeMessage: string;
  rightFirstMessage: string;
  rightTime: string;
  showAvatarImages: boolean;
  showMore: boolean;
  showMoreMaxLines: number;
};

export type EmptyStateSettings = {
  title: string;
  description: string;
  density: SurfaceDensity;
  showIcon: boolean;
  icon: FontAwesomeIconName;
  primaryAction: boolean;
  primaryActionLabel: string;
  secondaryAction: boolean;
  secondaryActionLabel: string;
};

export type BadgeSettings = {
  label: string;
  tone: BadgeTone;
  variant: BadgeVariant;
  size: BadgeSize;
  dot: boolean;
  showCount: boolean;
  count: number;
};

export type AvatarSettings = {
  name: string;
  size: AvatarSize;
  shape: AvatarShape;
  srcEnabled: boolean;
  src: string;
};

export type AvatarGroupSettings = {
  size: AvatarSize;
  max: number;
};

export type ListSettings = {
  density: SurfaceDensity;
  ordered: boolean;
  showIcons: boolean;
};

export type DescriptionListSettings = {
  layout: DescriptionListLayout;
};

export type DividerSettings = {
  orientation: DividerOrientation;
  tone: DividerTone;
  labelEnabled: boolean;
  label: string;
};

export type ContentTimelineRowStyle = "avatar" | "status";

export type ContentTimelineSettings = {
  includeGroups: boolean;
  includeStatus: boolean;
  includeTags: boolean;
  rowStyles: [
    ContentTimelineRowStyle,
    ContentTimelineRowStyle,
    ContentTimelineRowStyle,
  ];
};

export type TreeViewSettings = {
  expandRoots: boolean;
};

export type TreeMenuSettings = {
  expandRoots: boolean;
  showMeta: boolean;
};

export type MasonryGridSettings = {
  columns: number;
  gap: number;
};

export type PropertyGridSettings = {
  bordered: boolean;
  copyable: boolean;
};

export type StackSettings = {
  direction: "row" | "column";
  gap: number;
  wrap: boolean;
};

export type ColumnsSettings = {
  columns: number;
  direction: "row" | "column";
  gap: number;
};

export type GridSettings = {
  columns: number;
  gap: number;
};

export type SplitterSettings = {
  orientation: "horizontal" | "vertical";
  defaultSize: number;
};

export type ResizeHandleSettings = {
  background: "accent" | "contrast" | "none" | "subtle";
  height: "full" | "medium" | "short" | "tall";
  orientation: "horizontal" | "vertical";
  transparent: boolean;
};

export type ResizablePanelSettings = {
  defaultWidth: number;
  defaultHeight: number;
};

export type DockLayoutSettings = {
  showLeft: boolean;
  showRight: boolean;
  showTop: boolean;
  showBottom: boolean;
};

export type DesktopDockSettings = {
  autoHide: boolean;
  position: "bottom" | "left" | "right";
  resizable: boolean;
  size: number;
};

export type DesktopEnvironmentSettings = {
  dockAutoHide: boolean;
  dockSize: number;
};

export type ThreePaneLayoutSettings = {
  defaultLeftWidth: number;
  defaultRightWidth: number;
  handleBackground: "accent" | "contrast" | "none" | "subtle";
  handleBorderRadius: number;
  handleHeight: "full" | "medium" | "short" | "tall";
  handleMarginBlock: number;
  height: "auto" | "full";
  maxLeftWidth: number;
  maxRightWidth: number;
  minLeftWidth: number;
  minRightWidth: number;
  layoutResetKey?: number;
  persist: boolean;
  showLeft: boolean;
  showRight: boolean;
  workspaceScrollbarInset?: number;
};

export type ScrollAreaSettings = {
  autoHide: boolean;
  maxHeight: number;
  orientation: "vertical" | "horizontal" | "both";
  showOnHover: boolean;
  thickness: number;
};

export type CustomScrollbarSettings = ScrollAreaSettings & {
  horizontalThumbShape: "round" | "square";
  horizontalTrackShape: "round" | "square";
  minThumbSize: number;
  trackInset: number;
  verticalThumbShape: "round" | "square";
  verticalTrackShape: "round" | "square";
};

export type AuthFormSettings = {
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
  currentPassword: string;
  remember: boolean;
  submitLabel: string;
  subtitle: string;
  title: string;
  verificationCode: string;
};

export type FormSubmissionDemoSettings = {
  collapsedDepth: number;
  showFieldStatus: boolean;
  submitLabel: string;
  subtitle: string;
  title: string;
};

export type AspectRatioSettings = {
  ratio: "16 / 9" | "4 / 3" | "1 / 1" | "9 / 16";
};

export type ContainerSettings = {
  size: "sm" | "md" | "lg" | "xl" | "full";
  padded: boolean;
};

export type SpacerSettings = {
  axis: "x" | "y" | "both";
  size: number | "small" | "medium" | "large";
  flex: boolean;
};

export type BreadcrumbSettings = {
  separator: string;
};

export type PaginationSettings = {
  page: number;
  pageCount: number;
};

export type PageHeaderSettings = {
  showBreadcrumbs: boolean;
  showActions: boolean;
};

export type ToolbarSettings = {
  dense: boolean;
};

export type ApplicationHeaderSettings = {
  showProfile: boolean;
  showSearch: boolean;
};
export type ApplicationFooterSettings = { showActions: boolean; showBrand: boolean; showVersion: boolean };

export type DashboardWelcomeSettings = {
  greeting: "afternoon" | "auto" | "evening" | "morning";
  name: string;
  showDate: boolean;
  showWave: boolean;
  subtitle: string;
  tileLayout: "fill" | "fixed";
  wrapInContainer: boolean;
};

export type CrmWorkspaceSettings = Record<string, never>;

export type NotificationCentreSettings = {
  showWidgetBackground: boolean;
};

export type ContactDetailsSettings = {
  isStaffRecord: boolean;
  notesActiveTab: "notes" | "activities" | "documents" | "additional";
  notesTabsVariant: TabsVariant;
  showActions: boolean;
  showNotes: boolean;
  showStatus: boolean;
  summaryTabsVariant: TabsVariant;
};

export type ContactCardSettings = {
  isStaffRecord: boolean;
  showActions: boolean;
  showStatus: boolean;
  summaryTabsVariant: TabsVariant;
};

export type CompanyDetailsSettings = {
  notesActiveTab: "notes" | "activities" | "contacts" | "documents";
  notesTabsVariant: TabsVariant;
  showActions: boolean;
  showNotes: boolean;
  showStatus: boolean;
  summaryTabsVariant: TabsVariant;
};

export type CompanyCardSettings = {
  showActions: boolean;
  showStatus: boolean;
  summaryTabsVariant: TabsVariant;
};

export type BottomNavigationSettings = {
  value: string;
};

export type NavigationRailSettings = {
  collapsed: boolean;
  value: string;
};

export type SplitButtonSettings = {
  variant: ButtonVariant;
};

export type FabSettings = {
  extended: boolean;
  size: "sm" | "md" | "lg";
};

export type TileSettings = {
  icon: FontAwesomeIconName;
  label: string;
  tone: "purple" | "blue";
};

export type TilesLayout = "fill" | "fixed";

export type TilesSettings = {
  layout: TilesLayout;
};

export type StatTileSettings = {
  comparison: string;
  icon: FontAwesomeIconName;
  label: string;
  tone: "purple" | "blue";
  trend: "up" | "down";
  trendValue: string;
  value: string;
};

export type StatTilesSettings = {
  layout: TilesLayout;
};

export type PropertyInspectorSettings = {
  searchable: boolean;
};

export type FilterBuilderSettings = {
  seedCount: number;
};

export type QueryBuilderSettings = {
  combinator: "and" | "or";
};

export type RuleBuilderSettings = {
  showDisabled: boolean;
};

export type PermissionsMatrixSettings = Record<string, never>;

export type DualListBuilderSettings = {
  selectedCount: number;
};

export type SchedulerSettings = {
  startHour: number;
  endHour: number;
};

export type KanbanBoardSettings = {
  cardClickAction: "callback" | "modal" | "none";
  interactive: boolean;
};

export type CalendarSettings = {
  openDayOnSelect: boolean;
  showEvents: boolean;
  showMonthYearPicker: boolean;
};

export type ResourcePlannerSettings = {
  startHour: number;
  endHour: number;
};

export type JsonViewerSettings = {
  collapsedDepth: number;
};

export type StatisticSettings = {
  label: string;
  value: string;
  prefix: string;
  suffix: string;
  trendEnabled: boolean;
  trend: StatisticTrend;
  trendLabel: string;
};

export type IconSettings = {
  name: string;
  size: "sm" | "md" | "lg";
  tone: "default" | "muted" | "accent" | "success" | "warning" | "danger";
  labelEnabled: boolean;
  label: string;
};

export type IconBadgeSettings = {
  count: number;
  iconName: string;
  label: string;
  max: number;
  showToolbarDemo: boolean;
  showZero: boolean;
  size: "sm" | "md" | "lg";
  tone: "default" | "muted" | "accent" | "success" | "warning" | "danger";
  urgency: "standard" | "danger" | "warning" | "success" | "info";
};

export type SpinnerSettings = {
  size: "sm" | "md" | "lg";
  tone: "accent" | "muted" | "inverse";
  label: string;
};

export type ClockSettings = {
  showAnalog: boolean;
  showDate: boolean;
  showDigital: boolean;
  size: "sm" | "md" | "lg";
};

export type FlipClockSettings = {
  showDate: boolean;
  showSeconds: boolean;
  showFrames: boolean;
  size: "sm" | "md" | "lg";
};

export type TextMarqueeSettings = {
  text: string;
  direction: "left" | "right";
  speed: number;
  gap: number;
  pauseOnHover: boolean;
  fadeEdges: boolean;
  surface: boolean;
};

export type BackgroundBlobsSettings = {
  animated: boolean;
  brightness: number;
  blur: number;
  colors: string[];
  count: number;
  padParent: boolean;
  placement: "absolute" | "fixed";
  size: "too-large" | "large" | "medium" | "small";
};

export type BackgroundBlobsLabSettings = {
  controlRadius: ControlRadius;
  transparency: "none" | "standard" | "glass";
  containerSize: "sm" | "md" | "lg" | "xl" | "full";
  containerPadded: boolean;
};

export type TextSettings = {
  content: string;
  padding: "snug" | "compact" | "comfortable" | "relaxed" | "cozy";
  size: 100 | 200 | 300 | 400 | 500;
  weight: 300 | 400 | 500 | 600 | 700;
};

export type HeadingSettings = TextSettings & {
  level: 1 | 2 | 3 | 4 | 5 | 6;
};

export type PortalSettings = {
  disabled: boolean;
  message: string;
};

export type PortalHostSettings = {
  hostId: string;
  message: string;
};

export type VisuallyHiddenSettings = {
  text: string;
};

export type FocusTrapSettings = {
  active: boolean;
};

export type KeyboardShortcutSettings = {
  keys: string;
  size: "sm" | "md";
};

export type HotkeyManagerSettings = {
  enabled: boolean;
  key: string;
};

export type CopyButtonSettings = {
  value: string;
  label: string;
  copiedLabel: string;
};

export type ClipboardSettings = {
  value: string;
};

export type ThemeProviderSettings = {
  theme: Theme;
};

export type ThemeSwitcherSettings = {
  theme: Theme;
  label: string;
};

export type ResizeObserverSettings = {
  hint: string;
};

export type IntersectionObserverSettings = {
  threshold: number;
};

export type SidebarSettings = {
  side: SidebarSide;
  collapsed: boolean;
  density: SurfaceDensity;
  showHeader: boolean;
  headerTitle: string;
  showFooter: boolean;
  footerText: string;
  footerPaddingBottom: boolean;
  footerPaddingLeft: boolean;
  footerPaddingRight: boolean;
  footerPaddingTop: boolean;
  activeItem: "overview" | "library" | "templates" | "tokens" | "settings";
  groupOpen: boolean;
  paddingBottom: boolean;
  paddingLeft: boolean;
  paddingRight: boolean;
  paddingTop: boolean;
  persistState: boolean;
  height: DashboardSectionHeight;
  wrapInContainer?: boolean;
};

export type TopNavigationActiveMenu =
  "app" | "edit" | "file" | "help" | "none" | "view" | "window";

export type TopNavigationSettings = {
  activeMenu: TopNavigationActiveMenu;
  closeOnEscape: boolean;
  closeOnOutside: boolean;
  closeOnSelect: boolean;
  density: SurfaceDensity;
  showShortcuts: boolean;
};

export type MegaMenuColumnCount = 1 | 2 | 3 | 4;
export type MegaMenuItemsPerColumn = 1 | 2 | 3 | 4 | 5;

export type MegaMenuSettings = {
  closeOnEscape: boolean;
  closeOnOutside: boolean;
  columnCount: MegaMenuColumnCount;
  density: SurfaceDensity;
  featured: boolean;
  featuredActionLabel: string;
  featuredDescription: string;
  featuredEyebrow: string;
  featuredTitle: string;
  itemsPerColumn: MegaMenuItemsPerColumn;
};

export type ControlSettingsBySlug = {
  "jet-set-willy": Record<string, never>;
  asteroids: Record<string, never>;
  "infinite-selectable-list": {
    hasMore: boolean;
    scrollbarSizing: "loaded" | "virtual";
    selectionIndicator: "none" | "checkbox" | "radio";
    virtualItemCount: number;
  };
  "async-multi-select": AsyncMultiSelectSettings;
  "markdown": MarkdownSettings;
  "code-editor": CodeEditorSettings;
  "confirm-dialog": ConfirmDialogSettings;
  "bottom-sheet": BottomSheetSettings;
  "tree-table": TreeTableSettings;
  "error-state": ErrorStateSettings;
  "overflow-toolbar": OverflowToolbarSettings;
  "virtual-list": {
    hasMore: boolean;
    scrollbarSizing: "loaded" | "virtual";
    virtualItemCount: number;
  };
  "product-tour": ProductTourSettings;
  "mention-input": MentionInputSettings;
  "recurrence-editor": RecurrenceEditorSettings;
  "time-range-picker": TimeRangePickerSettings;
  "signature-pad": SignaturePadSettings;
  "diff-viewer": DiffViewerSettings;
  button: ButtonSettings;
  "submit-button": ButtonSettings;
  "reset-button": ButtonSettings;
  checkbox: CheckboxSettings;
  switch: SwitchSettings;
  "radio-group": RadioGroupSettings;
  "chip-input": ChipInputSettings;
  "list-field": ListFieldSettings;
  "choice-chips": ChoiceChipsSettings;
  "color-picker": ColorPickerSettings;
  "date-picker": ValueFieldSettings;
  "time-picker": ValueFieldSettings;
  "datetime-picker": ValueFieldSettings;
  "month-picker": ValueFieldSettings;
  "week-picker": ValueFieldSettings;
  "email-input": ValueFieldSettings;
  "url-input": ValueFieldSettings;
  "search-input": ValueFieldSettings;
  "search-box": SearchBoxSettings;
  "file-upload": FileUploadSettings;
  "image-crop-upload": ImageCropUploadSettings;
  "hidden-input": HiddenInputSettings;
  "number-input": NumberInputSettings;
  "password-input": ValueFieldSettings;
  "range-slider": RangeSettings;
  select: SelectSettings;
  "text-input": TextInputSettings;
  textarea: TextareaSettings;
  "note-composer": NoteComposerSettings;
  "rich-text-field": RichTextFieldSettings;
  "filter-select": FilterSelectSettings;
  "multi-select": MultiSelectSettings;
  "transfer-list": TransferListSettings;
  "password-strength-field": PasswordStrengthSettings;
  "rating-input": RatingInputSettings;
  "segmented-control": SegmentedControlSettings;
  "form-wizard": FormWizardSettings;
  "async-select": AsyncSelectSettings;
  "save-state-indicator": SaveStateIndicatorSettings;
  "editable-data-table": EditableDataTableSettings;
  "bulk-action-bar": BulkActionBarSettings;
  "file-manager": FileManagerSettings;
  "audit-log": AuditLogSettings;
  "upload-queue": UploadQueueSettings;
  "slider-range": SliderRangeSettings;
  "otp-input": OtpInputSettings;
  "date-range-picker": DateRangeSettings;
  combobox: ComboboxSettings;
  "currency-input": CurrencyInputSettings;
  "currency-select": CurrencySelectSettings;
  "masked-input": MaskedInputSettings;
  "multi-file-upload": MultiFileUploadSettings;
  "checkbox-group": CheckboxGroupSettings;
  "form-validation-summary": FormValidationSettings;
  "phone-number-input": PhoneNumberInputSettings;
  "country-picker": CountryPickerSettings;
  "language-picker": LanguagePickerSettings;
  "tree-select": TreeSelectSettings;
  cascader: CascaderSettings;
  "theme-toggle": ThemeToggleSettings;
  "accent-color-picker": AccentColorPickerSettings;
  "colour-clouds": ColourCloudsSettings;
  "icon-picker": IconPickerSettings;
  "emoji-picker": EmojiPickerSettings;
  tooltip: TooltipSettings;
  dialog: DialogSettings;
  drawer: DrawerSettings;
  "dropdown-menu": DropdownMenuSettings;
  "context-menu": ContextMenuSettings;
  "command-palette": CommandPaletteSettings;
  modal: ModalSettings;
  popover: PopoverSettings;
  alert: AlertSettings;
  toast: ToastSettings;
  "cookie-consent": CookieConsentSettings;
  tabs: TabsSettings;
  card: CardSettings;
  panel: PanelSettings;
  section: SectionSettings;
  table: TableSettings;
  "data-grid": DataGridSettings;
  skeleton: SkeletonSettings;
  carousel: CarouselSettings;
  "video-player": VideoPlayerSettings;
  "audio-player": AudioPlayerSettings;
  lightbox: LightboxSettings;
  "image-thumbnail": ImageThumbnailSettings;
  "image-gallery": ImageGallerySettings;
  "model-viewer": ModelViewerSettings;
  "model-lightbox": ModelLightboxSettings;
  "model-thumbnail": ModelThumbnailSettings;
  "model-gallery": ModelGallerySettings;
  accordion: AccordionSettings;
  "accordion-group": AccordionGroupSettings;
  "show-more": ShowMoreSettings;
  "chat-bubble": ChatBubbleSettings;
  text: TextSettings;
  heading: HeadingSettings;
  "lab-chat-conversation": ChatConversationSettings;
  "lab-background-blobs": BackgroundBlobsLabSettings;
  "empty-state": EmptyStateSettings;
  badge: BadgeSettings;
  avatar: AvatarSettings;
  "avatar-group": AvatarGroupSettings;
  list: ListSettings;
  "description-list": DescriptionListSettings;
  divider: DividerSettings;
  "content-timeline": ContentTimelineSettings;
  "tree-menu": TreeMenuSettings;
  "tree-view": TreeViewSettings;
  "masonry-grid": MasonryGridSettings;
  "property-grid": PropertyGridSettings;
  stack: StackSettings;
  columns: ColumnsSettings;
  grid: GridSettings;
  splitter: SplitterSettings;
  "resize-handle": ResizeHandleSettings;
  "resizable-panel": ResizablePanelSettings;
  "dock-layout": DockLayoutSettings;
  "three-pane-layout": ThreePaneLayoutSettings;
  "custom-scrollbar": CustomScrollbarSettings;
  "scroll-area": ScrollAreaSettings;
  "aspect-ratio": AspectRatioSettings;
  container: ContainerSettings;
  spacer: SpacerSettings;
  breadcrumb: BreadcrumbSettings;
  pagination: PaginationSettings;
  "page-header": PageHeaderSettings;
  toolbar: ToolbarSettings;
  "application-header": ApplicationHeaderSettings;
  "application-footer": ApplicationFooterSettings;
  "bottom-navigation": BottomNavigationSettings;
  "navigation-rail": NavigationRailSettings;
  "split-button": SplitButtonSettings;
  fab: FabSettings;
  tile: TileSettings;
  tiles: TilesSettings;
  "stat-tile": StatTileSettings;
  "stat-tiles": StatTilesSettings;
  "property-inspector": PropertyInspectorSettings;
  "filter-builder": FilterBuilderSettings;
  "query-builder": QueryBuilderSettings;
  "rule-builder": RuleBuilderSettings;
  "permissions-matrix": PermissionsMatrixSettings;
  "dual-list-builder": DualListBuilderSettings;
  scheduler: SchedulerSettings;
  "kanban-board": KanbanBoardSettings;
  calendar: CalendarSettings;
  "resource-planner": ResourcePlannerSettings;
  "json-viewer": JsonViewerSettings;
  statistic: StatisticSettings;
  icon: IconSettings;
  "icon-badge": IconBadgeSettings;
  spinner: SpinnerSettings;
  clock: ClockSettings;
  "flip-clock": FlipClockSettings;
  "text-marquee": TextMarqueeSettings;
  "background-blobs": BackgroundBlobsSettings;
  portal: PortalSettings;
  "portal-host": PortalHostSettings;
  "visually-hidden": VisuallyHiddenSettings;
  "focus-trap": FocusTrapSettings;
  "keyboard-shortcut": KeyboardShortcutSettings;
  "hotkey-manager": HotkeyManagerSettings;
  "copy-button": CopyButtonSettings;
  clipboard: ClipboardSettings;
  "theme-provider": ThemeProviderSettings;
  "theme-switcher": ThemeSwitcherSettings;
  "resize-observer": ResizeObserverSettings;
  "intersection-observer": IntersectionObserverSettings;
  desktop: CrmWorkspaceSettings;
  "desktop-window": CrmWorkspaceSettings;
  "desktop-dock": DesktopDockSettings;
  "desktop-icon": CrmWorkspaceSettings;
  sidebar: SidebarSettings;
  "mega-menu": MegaMenuSettings;
  "top-navigation": TopNavigationSettings;
} & Record<ChartControlSlug, ChartSettings> & {
    "kpi-card": StatCardSettings;
    "stat-card": StatCardSettings;
    gauge: GaugeSettings;
    sparkline: SparklineSettings;
    "progress-ring": ProgressRingSettings;
    "progress-bar": ProgressBarSettings;
    speedometer: SpeedometerSettings;
    "metric-tile": MetricTileSettings;
    map: MapSettings;
    "dashboard-content-container": DashboardContentContainerSettings;
    "pipeline-overview": PipelineOverviewSettings;
    "deals-over-time": DealsOverTimeSettings;
    "upcoming-tasks": UpcomingTasksSettings;
    "recent-activity": RecentActivitySettings;
    "top-performing-users": TopPerformingUsersSettings;
    "user-profile": UserProfileWidgetSettings;
    "profile-photo-upload": ProfilePhotoUploadWidgetSettings;
    "dashboard-list-columns": DashboardListColumnsSettings;
    "notes-activity": NotesActivitySettings;
    "lab-dashboard-list-columns": DashboardListColumnsSettings;
    "lab-dashboard-welcome": DashboardWelcomeSettings;
    "lab-desktop-environment": DesktopEnvironmentSettings;
    "pac-man": Record<string, never>;
    "lab-contact-directory": CrmWorkspaceSettings;
    "lab-company-directory": CrmWorkspaceSettings;
    "lab-sales-pipeline": CrmWorkspaceSettings;
    "lab-task-workspace": CrmWorkspaceSettings;
    "lab-notification-centre": NotificationCentreSettings;
    "lab-document-manager": CrmWorkspaceSettings;
    "lab-product-catalogue": CrmWorkspaceSettings;
    "lab-quotation-builder": CrmWorkspaceSettings;
    "lab-sales-order": CrmWorkspaceSettings;
    "lab-sales-invoice": CrmWorkspaceSettings;
    "lab-appointment-diary": CrmWorkspaceSettings;
    "lab-stock-control": CrmWorkspaceSettings;
    "lab-system-configuration": CrmWorkspaceSettings;
    "lab-company-details": CompanyDetailsSettings;
    "lab-company-card": CompanyCardSettings;
    "lab-company-notes": CompanyNotesSettings;
    "lab-contact-details": ContactDetailsSettings;
    "lab-contact-card": ContactCardSettings;
    "lab-contact-notes": NotesActivitySettings;
    "lab-notes-activity": NotesActivitySettings;
    "lab-sidebar": SidebarSettings;
    "lab-test-layout": ThreePaneLayoutSettings;
    "lab-user-profile": UserProfileWidgetSettings;
    "lab-login-form": AuthFormSettings;
    "lab-register-form": AuthFormSettings;
    "lab-otp-form": AuthFormSettings;
    "lab-passkey-login-form": AuthFormSettings;
    "lab-social-auth-form": AuthFormSettings;
    "lab-social-register-form": AuthFormSettings;
    "lab-forgot-password-form": AuthFormSettings;
    "lab-reset-password-form": AuthFormSettings;
    "lab-check-email-form": AuthFormSettings;
    "lab-email-verified-form": AuthFormSettings;
    "lab-link-expired-form": AuthFormSettings;
    "lab-change-password-form": AuthFormSettings;
    "lab-form-submission": FormSubmissionDemoSettings;
    "404-page": ErrorPageSettings;
    "403-page": ErrorPageSettings;
    "app-setup": AppSetupSettings;
    "status-indicator": StatusIndicatorSettings;
    "trend-badge": TrendBadgeSettings;
  };

export type ControlSettings = ControlSettingsBySlug[ControlSlug];

export type ControlDefinition<S extends ControlSlug = ControlSlug> = {
  slug: S;
  title: string;
  category: ComponentCategory;
  componentName: string;
  description: string;
  /** Catalog slugs for sub-components used in compositions. */
  compositionParts?: ControlSlug[];
  /** Marks the sidebar nav entry with an orange asterisk for discoverability. */
  isNew?: boolean;
  navigationGroup?: string;
  sourceFiles: string[];
  usesFieldShell: boolean;
};

export const formsControlOrder = [
  "button",
  "submit-button",
  "reset-button",
  "checkbox",
  "switch",
  "radio-group",
  "chip-input",
  "list-field",
  "choice-chips",
  "color-picker",
  "date-picker",
  "time-picker",
  "datetime-picker",
  "month-picker",
  "week-picker",
  "email-input",
  "url-input",
  "search-input",
  "search-box",
  "file-upload",
  "image-crop-upload",
  "hidden-input",
  "number-input",
  "password-input",
  "range-slider",
  "select",
  "text-input",
  "textarea",
  "note-composer",
  "rich-text-field",
  "filter-select",
  "multi-select",
  "transfer-list",
  "password-strength-field",
  "rating-input",
  "segmented-control",
  "form-wizard",
  "async-select",
  "async-multi-select",
  "slider-range",
  "otp-input",
  "date-range-picker",
  "combobox",
  "currency-input",
  "currency-select",
  "masked-input",
  "multi-file-upload",
  "checkbox-group",
  "form-validation-summary",
  "phone-number-input",
  "country-picker",
  "language-picker",
  "tree-select",
  "cascader",
] as const satisfies readonly ControlSlug[];
