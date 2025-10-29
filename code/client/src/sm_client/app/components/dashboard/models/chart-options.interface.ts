/**
 * Chart Options Interfaces
 *
 * TypeScript interfaces for all chart configuration objects used in the dashboard.
 * Provides strong typing and IntelliSense support for DevExtreme chart configurations.
 *
 * @version 1.0.0
 * @created 2025-01-28
 */

import {
    ChartType,
    ChartMode,
    ChartDataState,
    AxisType,
    LegendPosition,
    TooltipTrigger,
    AggregationMethod,
    ChartOrientation,
} from '../config/chart-constants';

// ============================================================================
// COMMON CHART INTERFACES
// ============================================================================

/**
 * Chart theme configuration interface
 */
export interface IChartTheme {
    /** Theme name */
    name: string;
    /** Primary color */
    primaryColor: string;
    /** Secondary color */
    secondaryColor: string;
    /** Color palette array */
    palette: string[];
    /** Font family */
    fontFamily: string;
    /** Background color */
    backgroundColor: string;
    /** Grid color */
    gridColor: string;
    /** Text color */
    textColor: string;
}

/**
 * Chart animation configuration interface
 */
export interface IChartAnimation {
    /** Enable/disable animations */
    enabled: boolean;
    /** Animation duration in milliseconds */
    duration: number;
    /** Easing function */
    easing: string;
    /** Maximum point count for animations */
    maxPointCountSupported?: number;
}

/**
 * Chart font configuration interface
 */
export interface IChartFont {
    /** Font family */
    family?: string;
    /** Font size */
    size?: number;
    /** Font weight */
    weight?: number | string;
    /** Font color */
    color?: string;
    /** Font style (italic, normal) */
    style?: string;
}

/**
 * Chart margin/padding configuration
 */
export interface IChartSpacing {
    /** Top spacing */
    top?: number;
    /** Right spacing */
    right?: number;
    /** Bottom spacing */
    bottom?: number;
    /** Left spacing */
    left?: number;
}

/**
 * Chart border configuration
 */
export interface IChartBorder {
    /** Border visibility */
    visible?: boolean;
    /** Border width */
    width?: number;
    /** Border color */
    color?: string;
    /** Border dash style */
    dashStyle?: string;
    /** Border corner radius */
    cornerRadius?: number;
}

/**
 * Chart shadow configuration
 */
export interface IChartShadow {
    /** Shadow opacity */
    opacity?: number;
    /** Shadow blur radius */
    blur?: number;
    /** Shadow horizontal offset */
    offsetX?: number;
    /** Shadow vertical offset */
    offsetY?: number;
    /** Shadow color */
    color?: string;
}

// ============================================================================
// CHART ELEMENT INTERFACES
// ============================================================================

/**
 * Chart title configuration
 */
export interface IChartTitle {
    /** Title text */
    text?: string;
    /** Title font */
    font?: IChartFont;
    /** Horizontal alignment */
    horizontalAlignment?: 'left' | 'center' | 'right';
    /** Vertical alignment */
    verticalAlignment?: 'top' | 'bottom';
    /** Title margin */
    margin?: IChartSpacing;
    /** Subtitle text */
    subtitle?: string | IChartSubtitle;
}

/**
 * Chart subtitle configuration
 */
export interface IChartSubtitle {
    /** Subtitle text */
    text: string;
    /** Subtitle font */
    font?: IChartFont;
}

/**
 * Chart legend configuration
 */
export interface IChartLegend {
    /** Legend visibility */
    visible?: boolean;
    /** Vertical alignment */
    verticalAlignment?: 'top' | 'bottom';
    /** Horizontal alignment */
    horizontalAlignment?: 'left' | 'center' | 'right';
    /** Legend orientation */
    orientation?: 'horizontal' | 'vertical';
    /** Item text position */
    itemTextPosition?: 'left' | 'right' | 'top' | 'bottom';
    /** Legend font */
    font?: IChartFont;
    /** Marker size */
    markerSize?: number;
    /** Padding */
    paddingLeftRight?: number;
    paddingTopBottom?: number;
    /** Column count */
    columnCount?: number;
    /** Row count */
    rowCount?: number;
    /** Item spacing */
    columnItemSpacing?: number;
    rowItemSpacing?: number;
    /** Border configuration */
    border?: IChartBorder;
    /** Background color */
    backgroundColor?: string;
    /** Custom legend items */
    customizeItems?: (items: any[]) => any[];
    /** Hover mode */
    hoverMode?: 'includePoints' | 'excludePoints' | 'none';
}

/**
 * Chart tooltip configuration
 */
export interface IChartTooltip {
    /** Tooltip visibility */
    enabled?: boolean;
    /** Shared tooltip for multiple series */
    shared?: boolean;
    /** Format string */
    format?: string;
    /** Custom format function */
    customizeTooltip?: (pointInfo: any) => any;
    /** Tooltip font */
    font?: IChartFont;
    /** Border configuration */
    border?: IChartBorder;
    /** Shadow configuration */
    shadow?: IChartShadow;
    /** Padding */
    paddingLeftRight?: number;
    paddingTopBottom?: number;
    /** Corner radius */
    cornerRadius?: number;
    /** Arrow length */
    arrowLength?: number;
    /** Z-index */
    zIndex?: number;
    /** Location */
    location?: 'center' | 'edge';
    /** Interactive mode */
    interactive?: boolean;
}

/**
 * Chart axis configuration
 */
export interface IChartAxis {
    /** Axis title */
    title?: string | IAxisTitle;
    /** Axis type */
    type?: AxisType;
    /** Value type */
    valueType?: 'numeric' | 'datetime' | 'string';
    /** Axis position */
    position?: 'left' | 'right' | 'top' | 'bottom';
    /** Label configuration */
    label?: IAxisLabel;
    /** Grid configuration */
    grid?: IAxisGrid;
    /** Tick configuration */
    tick?: IAxisTick;
    /** Minor tick configuration */
    minorTick?: IAxisTick;
    /** Axis line visibility */
    visible?: boolean;
    /** Axis line color */
    color?: string;
    /** Axis line width */
    width?: number;
    /** Axis opacity */
    opacity?: number;
    /** Min value */
    min?: number | Date;
    /** Max value */
    max?: number | Date;
    /** Inverted axis */
    inverted?: boolean;
    /** Logarithm base */
    logarithmBase?: number;
}

/**
 * Axis title configuration
 */
export interface IAxisTitle {
    /** Title text */
    text: string;
    /** Title font */
    font?: IChartFont;
    /** Title margin */
    margin?: number;
}

/**
 * Axis label configuration
 */
export interface IAxisLabel {
    /** Label visibility */
    visible?: boolean;
    /** Label rotation angle */
    rotationAngle?: number;
    /** Label alignment */
    alignment?: 'left' | 'center' | 'right';
    /** Label font */
    font?: IChartFont;
    /** Label format */
    format?: string;
    /** Custom format function */
    customizeText?: (value: any) => string;
    /** Overlapping behavior */
    overlappingBehavior?: 'rotate' | 'stagger' | 'hide' | 'none';
    /** Stagger count */
    staggeringSpacing?: number;
    /** Display mode */
    displayMode?: 'rotate' | 'stagger' | 'standard';
}

/**
 * Axis grid configuration
 */
export interface IAxisGrid {
    /** Grid visibility */
    visible?: boolean;
    /** Grid color */
    color?: string;
    /** Grid width */
    width?: number;
    /** Grid opacity */
    opacity?: number;
}

/**
 * Axis tick configuration
 */
export interface IAxisTick {
    /** Tick visibility */
    visible?: boolean;
    /** Tick color */
    color?: string;
    /** Tick width */
    width?: number;
    /** Tick length */
    length?: number;
    /** Tick opacity */
    opacity?: number;
}

// ============================================================================
// SERIES CONFIGURATION INTERFACES
// ============================================================================

/**
 * Chart series configuration
 */
export interface IChartSeries {
    /** Series type */
    type?: ChartType;
    /** Series name */
    name?: string;
    /** Argument field name */
    argumentField?: string;
    /** Value field name */
    valueField?: string;
    /** Tag field (for additional data) */
    tagField?: string;
    /** Series color */
    color?: string;
    /** Series visibility */
    visible?: boolean;
    /** Show in legend */
    showInLegend?: boolean;
    /** Label configuration */
    label?: ISeriesLabel;
    /** Point configuration */
    point?: ISeriesPoint;
    /** Border configuration */
    border?: IChartBorder;
    /** Hover style */
    hoverStyle?: ISeriesHoverStyle;
    /** Selection style */
    selectionStyle?: ISeriesSelectionStyle;
    /** Aggregation configuration */
    aggregation?: ISeriesAggregation;
}

/**
 * Series label configuration
 */
export interface ISeriesLabel {
    /** Label visibility */
    visible?: boolean;
    /** Label position */
    position?: 'inside' | 'outside';
    /** Label rotation angle */
    rotationAngle?: number;
    /** Label format */
    format?: string;
    /** Custom format function */
    customizeText?: (pointInfo: any) => string;
    /** Label font */
    font?: IChartFont;
    /** Label background color */
    backgroundColor?: string;
    /** Label border */
    border?: IChartBorder;
    /** Label connector */
    connector?: ILabelConnector;
}

/**
 * Label connector configuration
 */
export interface ILabelConnector {
    /** Connector visibility */
    visible?: boolean;
    /** Connector width */
    width?: number;
    /** Connector color */
    color?: string;
}

/**
 * Series point configuration
 */
export interface ISeriesPoint {
    /** Point visibility */
    visible?: boolean;
    /** Point symbol */
    symbol?: 'circle' | 'square' | 'triangle' | 'cross' | 'polygon';
    /** Point size */
    size?: number;
    /** Point color */
    color?: string;
    /** Point border */
    border?: IChartBorder;
    /** Hover style */
    hoverStyle?: IPointHoverStyle;
    /** Selection style */
    selectionStyle?: IPointSelectionStyle;
}

/**
 * Point hover style
 */
export interface IPointHoverStyle {
    /** Point size on hover */
    size?: number;
    /** Point color on hover */
    color?: string;
    /** Point border on hover */
    border?: IChartBorder;
}

/**
 * Point selection style
 */
export interface IPointSelectionStyle {
    /** Point size when selected */
    size?: number;
    /** Point color when selected */
    color?: string;
    /** Point border when selected */
    border?: IChartBorder;
}

/**
 * Series hover style
 */
export interface ISeriesHoverStyle {
    /** Color on hover */
    color?: string;
    /** Border on hover */
    border?: IChartBorder;
    /** Hatch style on hover */
    hatching?: ISeriesHatching;
}

/**
 * Series selection style
 */
export interface ISeriesSelectionStyle {
    /** Color when selected */
    color?: string;
    /** Border when selected */
    border?: IChartBorder;
    /** Hatch style when selected */
    hatching?: ISeriesHatching;
}

/**
 * Series hatching configuration
 */
export interface ISeriesHatching {
    /** Hatching direction */
    direction?: 'left' | 'right' | 'none';
    /** Hatching opacity */
    opacity?: number;
    /** Hatching step */
    step?: number;
    /** Hatching width */
    width?: number;
}

/**
 * Series aggregation configuration
 */
export interface ISeriesAggregation {
    /** Enable aggregation */
    enabled?: boolean;
    /** Aggregation method */
    method?: AggregationMethod;
    /** Calculation method */
    calculate?: (aggregationInfo: any, series: any) => any;
}

// ============================================================================
// SPECIFIC CHART TYPE INTERFACES
// ============================================================================

/**
 * Bar chart specific options
 */
export interface IBarChartOptions {
    /** Chart type */
    type?: 'bar' | 'stackedbar';
    /** Chart orientation */
    rotated?: boolean;
    /** Bar width */
    barWidth?: number;
    /** Bar padding */
    barPadding?: number;
    /** Bar group padding */
    barGroupPadding?: number;
    /** Corner radius */
    cornerRadius?: number;
    /** Series configuration */
    series?: IChartSeries[];
    /** Common series settings */
    commonSeriesSettings?: Partial<IChartSeries>;
    /** Argument axis */
    argumentAxis?: IChartAxis;
    /** Value axis */
    valueAxis?: IChartAxis;
    /** Title */
    title?: IChartTitle;
    /** Legend */
    legend?: IChartLegend;
    /** Tooltip */
    tooltip?: IChartTooltip;
    /** Animation */
    animation?: IChartAnimation;
    /** Theme */
    theme?: IChartTheme;
    /** Palette */
    palette?: string | string[];
    /** Data source */
    dataSource?: any[];
    /** Size */
    size?: IChartSize;
    /** Export */
    export?: IChartExport;
    /** Loading indicator */
    loadingIndicator?: ILoadingIndicator;
    /** Event handlers */
    onPointClick?: (e: any) => void;
    onLegendClick?: (e: any) => void;
    onDone?: (e: any) => void;
}

/**
 * Gauge chart specific options
 */
export interface IGaugeOptions {
    /** Gauge type */
    type?: 'gauge' | 'circular';
    /** Value */
    value?: number;
    /** Sub-values */
    subvalues?: number[];
    /** Start value */
    startValue?: number;
    /** End value */
    endValue?: number;
    /** Geometry */
    geometry?: IGaugeGeometry;
    /** Scale */
    scale?: IGaugeScale;
    /** Range container */
    rangeContainer?: IGaugeRangeContainer;
    /** Value indicator */
    valueIndicator?: IValueIndicator;
    /** Sub-value indicators */
    subvalueIndicator?: IValueIndicator;
    /** Title */
    title?: IChartTitle;
    /** Tooltip */
    tooltip?: IChartTooltip;
    /** Animation */
    animation?: IChartAnimation;
    /** Size */
    size?: IChartSize;
    /** Export */
    export?: IChartExport;
    /** Loading indicator */
    loadingIndicator?: ILoadingIndicator;
}

/**
 * Gauge geometry configuration
 */
export interface IGaugeGeometry {
    /** Start angle (in degrees) */
    startAngle?: number;
    /** End angle (in degrees) */
    endAngle?: number;
}

/**
 * Gauge scale configuration
 */
export interface IGaugeScale {
    /** Start value */
    startValue?: number;
    /** End value */
    endValue?: number;
    /** Tick interval */
    tickInterval?: number;
    /** Minor tick interval */
    minorTickInterval?: number;
    /** Label configuration */
    label?: IAxisLabel;
    /** Tick configuration */
    tick?: IAxisTick;
    /** Minor tick configuration */
    minorTick?: IAxisTick;
}

/**
 * Gauge range container configuration
 */
export interface IGaugeRangeContainer {
    /** Background color */
    backgroundColor?: string;
    /** Ranges */
    ranges?: IGaugeRange[];
    /** Palette */
    palette?: string | string[];
    /** Width */
    width?: number;
}

/**
 * Gauge range configuration
 */
export interface IGaugeRange {
    /** Start value */
    startValue: number;
    /** End value */
    endValue: number;
    /** Range color */
    color: string;
}

/**
 * Value indicator configuration
 */
export interface IValueIndicator {
    /** Indicator type */
    type?: 'rectangleNeedle' | 'triangleNeedle' | 'twoColorNeedle' | 'rangeBar' | 'triangleMarker' | 'textCloud';
    /** Indicator color */
    color?: string;
    /** Indicator width */
    width?: number;
    /** Indicator length */
    length?: number;
    /** Second color (for two-color needle) */
    secondColor?: string;
    /** Second fraction (for two-color needle) */
    secondFraction?: number;
    /** Spin template */
    spinTemplate?: string;
}

/**
 * Supplier chart specific options (for dashboard supplier charts)
 */
export interface ISupplierChartOptions extends IBarChartOptions {
    /** Supplier-specific data fields */
    supplierField?: string;
    countField?: string;
    /** Color mapping by supplier status */
    colorByStatus?: boolean;
    /** Status field name */
    statusField?: string;
    /** Drill-down support */
    enableDrillDown?: boolean;
    /** Maximum suppliers to display */
    maxSuppliersDisplayed?: number;
}

// ============================================================================
// UTILITY INTERFACES
// ============================================================================

/**
 * Chart size configuration
 */
export interface IChartSize {
    /** Chart width */
    width?: number | string;
    /** Chart height */
    height?: number | string;
}

/**
 * Chart export configuration
 */
export interface IChartExport {
    /** Enable export */
    enabled?: boolean;
    /** File name */
    fileName?: string;
    /** Export formats */
    formats?: string[];
    /** Allow exporting selected data */
    allowExportSelectedData?: boolean;
    /** Printing enabled */
    printingEnabled?: boolean;
    /** Background color for export */
    backgroundColor?: string;
    /** Proxy URL for server-side export */
    proxyUrl?: string;
}

/**
 * Loading indicator configuration
 */
export interface ILoadingIndicator {
    /** Enable loading indicator */
    enabled?: boolean;
    /** Show immediately */
    show?: boolean;
    /** Loading text */
    text?: string;
    /** Loading font */
    font?: IChartFont;
    /** Background color */
    backgroundColor?: string;
}

/**
 * Chart data point interface
 */
export interface IChartDataPoint {
    /** Argument (x-axis value) */
    arg: string | number | Date;
    /** Value (y-axis value) */
    val: number;
    /** Series name */
    series?: string;
    /** Additional tag data */
    tag?: any;
    /** Point color override */
    color?: string;
}

/**
 * Chart series data interface
 */
export interface IChartSeriesData {
    /** Series name */
    name: string;
    /** Series data points */
    data: IChartDataPoint[];
    /** Series type override */
    type?: ChartType;
    /** Series color */
    color?: string;
}

/**
 * Chart configuration result (for factory methods)
 */
export interface IChartConfig {
    /** Chart options */
    options: IBarChartOptions | IGaugeOptions | ISupplierChartOptions;
    /** Chart data */
    dataSource: any[];
    /** Chart theme */
    theme?: IChartTheme;
    /** Additional metadata */
    metadata?: {
        created?: Date;
        version?: string;
        [key: string]: any;
    };
}

/**
 * Chart state interface
 */
export interface IChartState {
    /** Current data state */
    dataState: ChartDataState;
    /** Current mode */
    mode: ChartMode;
    /** Is loading */
    isLoading: boolean;
    /** Error message */
    error?: string;
    /** Selected points */
    selectedPoints?: any[];
    /** Zoom level */
    zoomLevel?: number;
}

/**
 * Chart event interface
 */
export interface IChartEvent {
    /** Event type */
    type: string;
    /** Event target */
    target?: any;
    /** Event data */
    data?: any;
    /** Timestamp */
    timestamp: Date;
}

/**
 * Chart callback handlers interface
 */
export interface IChartCallbacks {
    /** Point click handler */
    onPointClick?: (event: IChartEvent) => void;
    /** Point hover handler */
    onPointHover?: (event: IChartEvent) => void;
    /** Legend click handler */
    onLegendClick?: (event: IChartEvent) => void;
    /** Chart done rendering handler */
    onDone?: (event: IChartEvent) => void;
    /** Chart drawn handler */
    onDrawn?: (event: IChartEvent) => void;
    /** Export handler */
    onExporting?: (event: IChartEvent) => void;
    /** Exported handler */
    onExported?: (event: IChartEvent) => void;
    /** Tooltip shown handler */
    onTooltipShown?: (event: IChartEvent) => void;
    /** Tooltip hidden handler */
    onTooltipHidden?: (event: IChartEvent) => void;
    /** Zoom handler */
    onZoomStart?: (event: IChartEvent) => void;
    onZoomEnd?: (event: IChartEvent) => void;
}

/**
 * Complete chart options interface combining all aspects
 */
export interface ICompleteChartOptions {
    /** Base configuration */
    config: IBarChartOptions | IGaugeOptions | ISupplierChartOptions;
    /** State management */
    state?: IChartState;
    /** Event callbacks */
    callbacks?: IChartCallbacks;
    /** Theme override */
    theme?: IChartTheme;
}

/**
 * Export all interfaces
 */
export {
    ChartType,
    ChartMode,
    ChartDataState,
    AxisType,
    LegendPosition,
    TooltipTrigger,
    AggregationMethod,
    ChartOrientation,
};
