/**
 * Chart Configuration Constants
 *
 * Centralized constants for chart configuration including animation timings,
 * default configurations, magic numbers, and TypeScript enums.
 * Used across all dashboard chart components to ensure consistency.
 *
 * @version 1.0.0
 * @created 2025-01-28
 */

// ============================================================================
// ANIMATION CONSTANTS
// ============================================================================

/**
 * Chart animation duration constants (in milliseconds)
 * Aligned with Material Design motion guidelines
 */
export const CHART_ANIMATION_DURATION = {
    /** Very quick animations for immediate feedback (100ms) */
    INSTANT: 100,
    /** Fast animations for simple transitions (200ms) */
    FAST: 200,
    /** Standard animation duration for most chart transitions (300ms) */
    NORMAL: 300,
    /** Slower animations for complex transitions (500ms) */
    SLOW: 500,
    /** Extended animations for dramatic effects (700ms) */
    SLOWER: 700,
    /** Initial chart load animation (1000ms) */
    INITIAL_LOAD: 1000,
    /** Tooltip show/hide animation (150ms) */
    TOOLTIP: 150,
    /** Legend interaction animation (250ms) */
    LEGEND: 250,
} as const;

/**
 * Easing functions for chart animations
 * Based on Material Design motion specifications
 */
export const EASING_FUNCTIONS = {
    /** Standard easing - balanced acceleration and deceleration */
    STANDARD: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
    /** Deceleration easing - elements enter at full velocity */
    DECELERATE: 'cubic-bezier(0.0, 0.0, 0.2, 1)',
    /** Acceleration easing - elements exit at full velocity */
    ACCELERATE: 'cubic-bezier(0.4, 0.0, 1, 1)',
    /** Sharp easing - quick and decisive */
    SHARP: 'cubic-bezier(0.4, 0.0, 0.6, 1)',
    /** Ease in-out - smooth start and end */
    EASE_IN_OUT: 'cubic-bezier(0.42, 0, 0.58, 1)',
    /** Linear - constant speed */
    LINEAR: 'linear',
    /** Ease out - gradual deceleration */
    EASE_OUT: 'ease-out',
} as const;

// ============================================================================
// DEFAULT CONFIGURATION VALUES
// ============================================================================

/**
 * Default tooltip configuration for all charts
 */
export const DEFAULT_TOOLTIP_CONFIG = {
    enabled: true,
    shared: false,
    format: undefined,
    customizeTooltip: undefined,
    font: {
        size: 12,
        family: "'Roboto', 'Segoe UI', sans-serif",
        weight: 400,
    },
    border: {
        visible: true,
        width: 1,
        color: '#e0e0e0',
    },
    shadow: {
        opacity: 0.15,
        blur: 8,
        offsetX: 0,
        offsetY: 2,
    },
    paddingLeftRight: 12,
    paddingTopBottom: 8,
    cornerRadius: 4,
    arrowLength: 8,
    zIndex: 10000,
} as const;

/**
 * Default legend configuration for all charts
 */
export const DEFAULT_LEGEND_CONFIG = {
    visible: true,
    verticalAlignment: 'bottom' as const,
    horizontalAlignment: 'center' as const,
    orientation: 'horizontal' as const,
    itemTextPosition: 'right' as const,
    font: {
        size: 12,
        family: "'Roboto', 'Segoe UI', sans-serif",
        weight: 400,
        color: '#757575',
    },
    markerSize: 12,
    paddingLeftRight: 10,
    paddingTopBottom: 10,
    columnCount: undefined,
    rowCount: 1,
    columnItemSpacing: 20,
    rowItemSpacing: 8,
    border: {
        visible: false,
        width: 1,
        color: '#e0e0e0',
    },
} as const;

/**
 * Default title configuration for charts
 */
export const DEFAULT_TITLE_CONFIG = {
    text: undefined,
    font: {
        size: 18,
        family: "'Roboto', 'Segoe UI', sans-serif",
        weight: 600,
        color: '#212121',
    },
    margin: {
        top: 10,
        bottom: 10,
        left: 0,
        right: 0,
    },
    horizontalAlignment: 'center' as const,
    verticalAlignment: 'top' as const,
} as const;

/**
 * Default export/print configuration
 */
export const DEFAULT_EXPORT_CONFIG = {
    enabled: true,
    fileName: 'chart',
    formats: ['PNG', 'PDF', 'SVG'],
    allowExportSelectedData: false,
    printingEnabled: true,
} as const;

/**
 * Default animation configuration for charts
 */
export const DEFAULT_ANIMATION_CONFIG = {
    enabled: true,
    duration: CHART_ANIMATION_DURATION.NORMAL,
    easing: EASING_FUNCTIONS.STANDARD,
    maxPointCountSupported: 300,
} as const;

/**
 * Default loading indicator configuration
 */
export const DEFAULT_LOADING_INDICATOR_CONFIG = {
    enabled: true,
    show: true,
    text: 'Loading...',
    font: {
        size: 14,
        family: "'Roboto', 'Segoe UI', sans-serif",
        weight: 400,
    },
} as const;

// ============================================================================
// MAGIC NUMBERS - GEOMETRY AND SIZING
// ============================================================================

/**
 * Bar chart specific constants
 */
export const BAR_CHART_GEOMETRY = {
    /** Default bar width (in pixels) */
    DEFAULT_BAR_WIDTH: 40,
    /** Minimum bar width */
    MIN_BAR_WIDTH: 15,
    /** Maximum bar width */
    MAX_BAR_WIDTH: 80,
    /** Bar padding as percentage of width */
    BAR_PADDING: 0.2,
    /** Group padding between bar groups */
    GROUP_PADDING: 0.3,
    /** Corner radius for rounded bars */
    CORNER_RADIUS: 4,
    /** Label offset from bar */
    LABEL_OFFSET: 5,
} as const;

/**
 * Gauge chart specific constants
 */
export const GAUGE_GEOMETRY = {
    /** Gauge inner radius as percentage */
    INNER_RADIUS: 0.5,
    /** Gauge start angle (in degrees) */
    START_ANGLE: 225,
    /** Gauge end angle (in degrees) */
    END_ANGLE: -45,
    /** Range bar width */
    RANGE_BAR_WIDTH: 10,
    /** Value indicator width */
    VALUE_INDICATOR_WIDTH: 8,
    /** Label indent from center */
    LABEL_INDENT: 25,
    /** Tick interval for major ticks */
    MAJOR_TICK_INTERVAL: 20,
    /** Tick interval for minor ticks */
    MINOR_TICK_INTERVAL: 5,
} as const;

/**
 * Line chart specific constants
 */
export const LINE_CHART_GEOMETRY = {
    /** Default line width */
    LINE_WIDTH: 2,
    /** Line width on hover */
    HOVER_LINE_WIDTH: 3,
    /** Point size */
    POINT_SIZE: 6,
    /** Point size on hover */
    HOVER_POINT_SIZE: 8,
    /** Dash style options */
    DASH_STYLES: {
        SOLID: 'solid',
        DASHED: 'dash',
        DOTTED: 'dot',
        LONG_DASH: 'longDash',
        DASH_DOT: 'dashDot',
    },
} as const;

/**
 * Pie/Donut chart specific constants
 */
export const PIE_CHART_GEOMETRY = {
    /** Donut inner radius as percentage */
    DONUT_INNER_RADIUS: 0.6,
    /** Minimum segment angle (in degrees) to show label */
    MIN_LABEL_ANGLE: 15,
    /** Label offset from slice */
    LABEL_OFFSET: 10,
    /** Diameter of pie chart */
    DEFAULT_DIAMETER: 0.9,
    /** Segment border width */
    BORDER_WIDTH: 1,
} as const;

/**
 * Chart padding and spacing constants
 */
export const CHART_SPACING = {
    /** Chart margin from container edges */
    CHART_MARGIN: {
        TOP: 20,
        RIGHT: 20,
        BOTTOM: 20,
        LEFT: 20,
    },
    /** Padding inside chart area */
    CHART_PADDING: {
        TOP: 10,
        RIGHT: 10,
        BOTTOM: 10,
        LEFT: 10,
    },
    /** Minimum height for chart container */
    MIN_CHART_HEIGHT: 300,
    /** Default chart height */
    DEFAULT_CHART_HEIGHT: 400,
    /** Maximum recommended chart height */
    MAX_CHART_HEIGHT: 800,
    /** Grid spacing for responsive layouts */
    GRID_GUTTER: 16,
} as const;

/**
 * Axis configuration constants
 */
export const AXIS_CONFIG = {
    /** Axis line width */
    AXIS_LINE_WIDTH: 1,
    /** Grid line width */
    GRID_LINE_WIDTH: 1,
    /** Tick length */
    TICK_LENGTH: 5,
    /** Maximum number of axis labels before rotation */
    MAX_LABELS_BEFORE_ROTATION: 10,
    /** Label rotation angle when needed (in degrees) */
    LABEL_ROTATION: -45,
    /** Margin between axis and labels */
    LABEL_MARGIN: 10,
} as const;

// ============================================================================
// CHART TYPE ENUMS
// ============================================================================

/**
 * Supported chart types in the dashboard
 */
export enum ChartType {
    BAR = 'bar',
    LINE = 'line',
    AREA = 'area',
    PIE = 'pie',
    DONUT = 'doughnut',
    SCATTER = 'scatter',
    BUBBLE = 'bubble',
    GAUGE = 'gauge',
    STACKED_BAR = 'stackedbar',
    STACKED_AREA = 'stackedarea',
    SPLINE = 'spline',
    STEP_LINE = 'stepline',
    RANGE_BAR = 'rangebar',
    RANGE_AREA = 'rangearea',
}

/**
 * Chart rendering modes
 */
export enum ChartMode {
    /** Standard interactive mode */
    INTERACTIVE = 'interactive',
    /** Print-friendly mode */
    PRINT = 'print',
    /** Export mode (PNG, PDF, SVG) */
    EXPORT = 'export',
    /** Presentation mode (full screen) */
    PRESENTATION = 'presentation',
    /** Thumbnail/preview mode */
    THUMBNAIL = 'thumbnail',
}

/**
 * Chart data states
 */
export enum ChartDataState {
    /** Initial state, no data loaded */
    INITIAL = 'initial',
    /** Data is being loaded */
    LOADING = 'loading',
    /** Data loaded successfully */
    LOADED = 'loaded',
    /** Data is being refreshed */
    REFRESHING = 'refreshing',
    /** Error loading data */
    ERROR = 'error',
    /** No data available */
    EMPTY = 'empty',
}

/**
 * Chart interaction states
 */
export enum ChartInteractionState {
    /** Normal state */
    NORMAL = 'normal',
    /** User is hovering over element */
    HOVER = 'hover',
    /** Element is selected */
    SELECTED = 'selected',
    /** Element is disabled */
    DISABLED = 'disabled',
    /** Chart is in drill-down mode */
    DRILLDOWN = 'drilldown',
}

/**
 * Axis types
 */
export enum AxisType {
    /** Discrete values */
    DISCRETE = 'discrete',
    /** Continuous numeric values */
    CONTINUOUS = 'continuous',
    /** Logarithmic scale */
    LOGARITHMIC = 'logarithmic',
    /** Date/time values */
    DATETIME = 'datetime',
}

/**
 * Legend position options
 */
export enum LegendPosition {
    TOP = 'top',
    BOTTOM = 'bottom',
    LEFT = 'left',
    RIGHT = 'right',
    INSIDE = 'inside',
}

/**
 * Tooltip trigger modes
 */
export enum TooltipTrigger {
    /** Show on hover */
    HOVER = 'hover',
    /** Show on click */
    CLICK = 'click',
    /** Manual control */
    MANUAL = 'manual',
    /** No tooltip */
    NONE = 'none',
}

/**
 * Data aggregation methods
 */
export enum AggregationMethod {
    SUM = 'sum',
    AVERAGE = 'avg',
    COUNT = 'count',
    MIN = 'min',
    MAX = 'max',
    MEDIAN = 'median',
    FIRST = 'first',
    LAST = 'last',
}

/**
 * Chart orientation
 */
export enum ChartOrientation {
    HORIZONTAL = 'horizontal',
    VERTICAL = 'vertical',
}

// ============================================================================
// COLOR AND STYLE CONSTANTS
// ============================================================================

/**
 * DevExtreme palette names
 */
export const CHART_PALETTES = {
    MATERIAL: 'Material',
    SOFT: 'Soft',
    OCEAN: 'Ocean',
    VINTAGE: 'Vintage',
    CARMINE: 'Carmine',
    DARK_MOON: 'Dark Moon',
    SOFT_BLUE: 'Soft Blue',
    DARK_VIOLET: 'Dark Violet',
    GREEN_MIST: 'Green Mist',
} as const;

/**
 * Chart point symbols
 */
export const POINT_SYMBOLS = {
    CIRCLE: 'circle',
    SQUARE: 'square',
    TRIANGLE: 'triangle',
    CROSS: 'cross',
    POLYGON: 'polygon',
} as const;

// ============================================================================
// RESPONSIVE BREAKPOINTS
// ============================================================================

/**
 * Responsive breakpoints for chart layouts
 */
export const CHART_BREAKPOINTS = {
    /** Mobile devices */
    MOBILE: 576,
    /** Tablets */
    TABLET: 768,
    /** Small desktops */
    DESKTOP_SM: 992,
    /** Medium desktops */
    DESKTOP_MD: 1200,
    /** Large desktops */
    DESKTOP_LG: 1600,
} as const;

/**
 * Chart configuration adjustments per breakpoint
 */
export const RESPONSIVE_CONFIG = {
    MOBILE: {
        legendVisible: false,
        titleFontSize: 14,
        labelFontSize: 10,
        barWidth: 20,
    },
    TABLET: {
        legendVisible: true,
        titleFontSize: 16,
        labelFontSize: 11,
        barWidth: 30,
    },
    DESKTOP: {
        legendVisible: true,
        titleFontSize: 18,
        labelFontSize: 12,
        barWidth: 40,
    },
} as const;

// ============================================================================
// DATA LIMITS AND THRESHOLDS
// ============================================================================

/**
 * Performance-related thresholds
 */
export const DATA_THRESHOLDS = {
    /** Maximum points before disabling animations */
    MAX_POINTS_WITH_ANIMATION: 300,
    /** Maximum points before showing warning */
    MAX_POINTS_RECOMMENDED: 1000,
    /** Maximum points before pagination required */
    MAX_POINTS_ABSOLUTE: 5000,
    /** Minimum data points to show trend line */
    MIN_POINTS_FOR_TREND: 5,
    /** Maximum legend items before scrolling */
    MAX_LEGEND_ITEMS: 20,
} as const;

// ============================================================================
// FORMAT PATTERNS
// ============================================================================

/**
 * Number format patterns
 */
export const NUMBER_FORMATS = {
    INTEGER: '#,##0',
    DECIMAL: '#,##0.00',
    DECIMAL_LONG: '#,##0.0000',
    PERCENT: '#,##0.00%',
    CURRENCY: '$#,##0.00',
    CURRENCY_NO_CENTS: '$#,##0',
    ABBREVIATED: '#,##0.#a',
} as const;

/**
 * Date format patterns
 */
export const DATE_FORMATS = {
    SHORT_DATE: 'MM/dd/yyyy',
    LONG_DATE: 'MMMM dd, yyyy',
    SHORT_DATETIME: 'MM/dd/yyyy HH:mm',
    LONG_DATETIME: 'MMMM dd, yyyy HH:mm:ss',
    TIME_ONLY: 'HH:mm:ss',
    MONTH_YEAR: 'MMMM yyyy',
    YEAR_ONLY: 'yyyy',
    ISO_8601: 'yyyy-MM-ddTHH:mm:ss',
} as const;

// ============================================================================
// ERROR MESSAGES
// ============================================================================

/**
 * Standard error messages for chart operations
 */
export const CHART_ERROR_MESSAGES = {
    NO_DATA: 'No data available to display',
    LOAD_ERROR: 'Error loading chart data',
    INVALID_CONFIG: 'Invalid chart configuration',
    UNSUPPORTED_TYPE: 'Unsupported chart type',
    RENDER_ERROR: 'Error rendering chart',
    EXPORT_ERROR: 'Error exporting chart',
} as const;

// ============================================================================
// DEVEXTREME SPECIFIC CONSTANTS
// ============================================================================

/**
 * DevExtreme chart event names
 */
export const CHART_EVENTS = {
    POINT_CLICK: 'onPointClick',
    POINT_HOVER_CHANGED: 'onPointHoverChanged',
    LEGEND_CLICK: 'onLegendClick',
    DONE: 'onDone',
    DRAWN: 'onDrawn',
    EXPORTED: 'onExported',
    EXPORTING: 'onExporting',
    TOOLTIP_SHOWN: 'onTooltipShown',
    TOOLTIP_HIDDEN: 'onTooltipHidden',
    ZOOMING: 'onZoomStart',
    ZOOMED: 'onZoomEnd',
    ARGUMENT_AXIS_CLICK: 'onArgumentAxisClick',
} as const;

/**
 * Export all constants as default
 */
export default {
    CHART_ANIMATION_DURATION,
    EASING_FUNCTIONS,
    DEFAULT_TOOLTIP_CONFIG,
    DEFAULT_LEGEND_CONFIG,
    DEFAULT_TITLE_CONFIG,
    DEFAULT_EXPORT_CONFIG,
    DEFAULT_ANIMATION_CONFIG,
    DEFAULT_LOADING_INDICATOR_CONFIG,
    BAR_CHART_GEOMETRY,
    GAUGE_GEOMETRY,
    LINE_CHART_GEOMETRY,
    PIE_CHART_GEOMETRY,
    CHART_SPACING,
    AXIS_CONFIG,
    ChartType,
    ChartMode,
    ChartDataState,
    ChartInteractionState,
    AxisType,
    LegendPosition,
    TooltipTrigger,
    AggregationMethod,
    ChartOrientation,
    CHART_PALETTES,
    POINT_SYMBOLS,
    CHART_BREAKPOINTS,
    RESPONSIVE_CONFIG,
    DATA_THRESHOLDS,
    NUMBER_FORMATS,
    DATE_FORMATS,
    CHART_ERROR_MESSAGES,
    CHART_EVENTS,
};
