/**
 * Chart Configuration Factory
 *
 * Factory class for creating and configuring DevExtreme charts.
 * Provides static methods for generating base configurations and applying common settings.
 *
 * @version 1.0.0
 * @created 2025-01-28
 */

import {
    CHART_ANIMATION_DURATION,
    EASING_FUNCTIONS,
    DEFAULT_TOOLTIP_CONFIG,
    DEFAULT_LEGEND_CONFIG,
    DEFAULT_TITLE_CONFIG,
    DEFAULT_EXPORT_CONFIG,
    DEFAULT_ANIMATION_CONFIG,
    BAR_CHART_GEOMETRY,
    GAUGE_GEOMETRY,
    ChartType,
} from '../config/chart-constants';

import {
    defaultChartTheme,
    materialColorPalette,
    ChartTheme,
} from '../config/chart-themes.config';

import {
    IBarChartOptions,
    IGaugeOptions,
    ISupplierChartOptions,
    IChartAnimation,
    IChartTooltip,
    IChartLegend,
    IChartTheme,
    IChartSeries,
} from '../models/chart-options.interface';

import {
    createTooltipFormatter,
    createAxisLabelFormatter,
} from './chart-formatter.util';

// ============================================================================
// CHART CONFIGURATION FACTORY CLASS
// ============================================================================

/**
 * Factory class for creating chart configurations
 * Provides static methods to generate consistent chart configurations
 */
export class ChartConfigFactory {
    /**
     * Default theme to use for all charts
     */
    private static defaultTheme: ChartTheme = defaultChartTheme;

    /**
     * Set the default theme for all charts
     *
     * @param theme - The theme to set as default
     */
    public static setDefaultTheme(theme: ChartTheme): void {
        ChartConfigFactory.defaultTheme = theme;
    }

    /**
     * Get the current default theme
     *
     * @returns Current default theme
     */
    public static getDefaultTheme(): ChartTheme {
        return ChartConfigFactory.defaultTheme;
    }

    // ========================================================================
    // BASE CONFIGURATION CREATORS
    // ========================================================================

    /**
     * Create base bar chart configuration
     *
     * @param options - Optional partial configuration to merge
     * @returns Complete bar chart configuration
     *
     * @example
     * const config = ChartConfigFactory.createBarChartConfig({
     *   dataSource: myData,
     *   title: { text: 'Sales by Region' }
     * });
     */
    public static createBarChartConfig(
        options: Partial<IBarChartOptions> = {}
    ): IBarChartOptions {
        const baseConfig: IBarChartOptions = {
            type: 'bar',
            rotated: false,
            barWidth: BAR_CHART_GEOMETRY.DEFAULT_BAR_WIDTH,
            palette: ChartConfigFactory.defaultTheme.colors.accent,
            animation: { ...DEFAULT_ANIMATION_CONFIG },
            tooltip: { ...DEFAULT_TOOLTIP_CONFIG },
            legend: { ...DEFAULT_LEGEND_CONFIG },
            export: { ...DEFAULT_EXPORT_CONFIG },
            commonSeriesSettings: {
                type: ChartType.BAR,
                argumentField: 'argument',
                valueField: 'value',
                label: {
                    visible: false,
                },
                point: {
                    visible: false,
                },
            },
            argumentAxis: {
                label: {
                    overlappingBehavior: 'rotate',
                    rotationAngle: -45,
                },
                grid: {
                    visible: true,
                },
            },
            valueAxis: {
                label: {
                    format: undefined,
                },
                grid: {
                    visible: true,
                },
            },
            dataSource: [],
            series: [],
        };

        return ChartConfigFactory.mergeChartOptions(baseConfig, options);
    }

    /**
     * Create stacked bar chart configuration
     *
     * @param options - Optional partial configuration to merge
     * @returns Complete stacked bar chart configuration
     */
    public static createStackedBarChartConfig(
        options: Partial<IBarChartOptions> = {}
    ): IBarChartOptions {
        const baseConfig = ChartConfigFactory.createBarChartConfig({
            type: 'stackedbar',
            commonSeriesSettings: {
                type: ChartType.STACKED_BAR,
            },
        });

        return ChartConfigFactory.mergeChartOptions(baseConfig, options);
    }

    /**
     * Create horizontal bar chart configuration
     *
     * @param options - Optional partial configuration to merge
     * @returns Complete horizontal bar chart configuration
     */
    public static createHorizontalBarChartConfig(
        options: Partial<IBarChartOptions> = {}
    ): IBarChartOptions {
        const baseConfig = ChartConfigFactory.createBarChartConfig({
            rotated: true,
            argumentAxis: {
                label: {
                    overlappingBehavior: 'hide',
                },
            },
        });

        return ChartConfigFactory.mergeChartOptions(baseConfig, options);
    }

    /**
     * Create base gauge configuration
     *
     * @param options - Optional partial configuration to merge
     * @returns Complete gauge configuration
     *
     * @example
     * const config = ChartConfigFactory.createGaugeConfig({
     *   value: 75,
     *   startValue: 0,
     *   endValue: 100
     * });
     */
    public static createGaugeConfig(options: Partial<IGaugeOptions> = {}): IGaugeOptions {
        const baseConfig: IGaugeOptions = {
            type: 'gauge',
            value: 0,
            startValue: 0,
            endValue: 100,
            geometry: {
                startAngle: GAUGE_GEOMETRY.START_ANGLE,
                endAngle: GAUGE_GEOMETRY.END_ANGLE,
            },
            scale: {
                startValue: 0,
                endValue: 100,
                tickInterval: GAUGE_GEOMETRY.MAJOR_TICK_INTERVAL,
                minorTickInterval: GAUGE_GEOMETRY.MINOR_TICK_INTERVAL,
                label: {
                    customizeText: (value: any) => `${value.value}`,
                },
            },
            rangeContainer: {
                ranges: [
                    {
                        startValue: 0,
                        endValue: 40,
                        color: materialColorPalette.semantic.error,
                    },
                    {
                        startValue: 40,
                        endValue: 70,
                        color: materialColorPalette.semantic.warning,
                    },
                    {
                        startValue: 70,
                        endValue: 100,
                        color: materialColorPalette.semantic.success,
                    },
                ],
            },
            valueIndicator: {
                type: 'rectangleNeedle',
                color: ChartConfigFactory.defaultTheme.colors.primary,
            },
            tooltip: {
                enabled: true,
                customizeTooltip: (valueInfo: any) => ({
                    text: `Value: ${valueInfo.value}`,
                }),
            },
            animation: { ...DEFAULT_ANIMATION_CONFIG },
            export: { ...DEFAULT_EXPORT_CONFIG },
        };

        return ChartConfigFactory.mergeChartOptions(baseConfig, options);
    }

    /**
     * Create supplier chart configuration (specialized bar chart for dashboard)
     *
     * @param options - Optional partial configuration to merge
     * @returns Complete supplier chart configuration
     */
    public static createSupplierChartConfig(
        options: Partial<ISupplierChartOptions> = {}
    ): ISupplierChartOptions {
        const baseConfig: ISupplierChartOptions = {
            ...ChartConfigFactory.createBarChartConfig(),
            supplierField: 'supplier',
            countField: 'count',
            enableDrillDown: true,
            maxSuppliersDisplayed: 10,
            commonSeriesSettings: {
                type: ChartType.BAR,
                argumentField: 'supplier',
                valueField: 'count',
            },
        };

        return ChartConfigFactory.mergeChartOptions(baseConfig, options);
    }

    /**
     * Create line chart configuration
     *
     * @param options - Optional partial configuration to merge
     * @returns Complete line chart configuration
     */
    public static createLineChartConfig(
        options: Partial<IBarChartOptions> = {}
    ): IBarChartOptions {
        const baseConfig: IBarChartOptions = {
            ...ChartConfigFactory.createBarChartConfig(),
            type: 'line',
            commonSeriesSettings: {
                type: ChartType.LINE,
                point: {
                    visible: true,
                    size: 6,
                    hoverStyle: {
                        size: 8,
                    },
                },
            },
        };

        return ChartConfigFactory.mergeChartOptions(baseConfig, options);
    }

    /**
     * Create pie chart configuration
     *
     * @param options - Optional partial configuration to merge
     * @returns Complete pie chart configuration
     */
    public static createPieChartConfig(
        options: Partial<IBarChartOptions> = {}
    ): IBarChartOptions {
        const baseConfig: IBarChartOptions = {
            type: 'pie',
            palette: ChartConfigFactory.defaultTheme.colors.accent,
            animation: { ...DEFAULT_ANIMATION_CONFIG },
            tooltip: { ...DEFAULT_TOOLTIP_CONFIG },
            legend: {
                ...DEFAULT_LEGEND_CONFIG,
                verticalAlignment: 'bottom',
                horizontalAlignment: 'center',
            },
            export: { ...DEFAULT_EXPORT_CONFIG },
            commonSeriesSettings: {
                type: ChartType.PIE,
                argumentField: 'argument',
                valueField: 'value',
                label: {
                    visible: true,
                    position: 'outside',
                    connector: {
                        visible: true,
                    },
                },
            },
            dataSource: [],
            series: [],
        };

        return ChartConfigFactory.mergeChartOptions(baseConfig, options);
    }

    // ========================================================================
    // THEME AND STYLE APPLICATORS
    // ========================================================================

    /**
     * Apply modern theme to chart configuration
     *
     * @param config - Base chart configuration
     * @param theme - Optional custom theme (uses default if not provided)
     * @returns Chart configuration with theme applied
     *
     * @example
     * let config = ChartConfigFactory.createBarChartConfig();
     * config = ChartConfigFactory.applyModernTheme(config);
     */
    public static applyModernTheme<T extends IBarChartOptions | IGaugeOptions>(
        config: T,
        theme?: ChartTheme
    ): T {
        const appliedTheme = theme || ChartConfigFactory.defaultTheme;

        return {
            ...config,
            palette: appliedTheme.colors.accent,
            title: config.title
                ? {
                      ...config.title,
                      font: {
                          ...appliedTheme.typography.fontFamilies,
                          family: appliedTheme.typography.fontFamilies.primary,
                          size: parseInt(appliedTheme.typography.fontSizes.xl),
                          weight: appliedTheme.typography.fontWeights.semibold,
                          color: appliedTheme.colors.text.primary,
                      },
                  }
                : config.title,
            legend: config.legend
                ? {
                      ...config.legend,
                      font: {
                          family: appliedTheme.typography.fontFamilies.primary,
                          size: parseInt(appliedTheme.typography.fontSizes.sm),
                          color: appliedTheme.colors.text.secondary,
                      },
                  }
                : config.legend,
            tooltip: config.tooltip
                ? {
                      ...config.tooltip,
                      font: {
                          family: appliedTheme.typography.fontFamilies.primary,
                          size: parseInt(appliedTheme.typography.fontSizes.sm),
                      },
                  }
                : config.tooltip,
        };
    }

    /**
     * Apply animations to chart configuration
     *
     * @param config - Base chart configuration
     * @param duration - Optional custom duration
     * @param easing - Optional custom easing function
     * @returns Chart configuration with animations applied
     */
    public static applyAnimations<T extends IBarChartOptions | IGaugeOptions>(
        config: T,
        duration?: number,
        easing?: string
    ): T {
        return {
            ...config,
            animation: {
                enabled: true,
                duration: duration || CHART_ANIMATION_DURATION.NORMAL,
                easing: easing || EASING_FUNCTIONS.STANDARD,
                maxPointCountSupported: DEFAULT_ANIMATION_CONFIG.maxPointCountSupported,
            },
        };
    }

    /**
     * Apply tooltip defaults to chart configuration
     *
     * @param config - Base chart configuration
     * @param customTooltip - Optional custom tooltip configuration
     * @returns Chart configuration with tooltip applied
     */
    public static applyTooltipDefaults<T extends IBarChartOptions | IGaugeOptions>(
        config: T,
        customTooltip?: Partial<IChartTooltip>
    ): T {
        return {
            ...config,
            tooltip: {
                ...DEFAULT_TOOLTIP_CONFIG,
                ...config.tooltip,
                ...customTooltip,
            },
        };
    }

    /**
     * Apply legend defaults to chart configuration
     *
     * @param config - Base chart configuration
     * @param customLegend - Optional custom legend configuration
     * @returns Chart configuration with legend applied
     */
    public static applyLegendDefaults<T extends IBarChartOptions | IGaugeOptions>(
        config: T,
        customLegend?: Partial<IChartLegend>
    ): T {
        return {
            ...config,
            legend: {
                ...DEFAULT_LEGEND_CONFIG,
                ...config.legend,
                ...customLegend,
            },
        };
    }

    /**
     * Apply responsive settings based on container width
     *
     * @param config - Base chart configuration
     * @param containerWidth - Width of chart container in pixels
     * @returns Chart configuration with responsive settings
     */
    public static applyResponsiveSettings<T extends IBarChartOptions | IGaugeOptions>(
        config: T,
        containerWidth: number
    ): T {
        // Mobile breakpoint
        if (containerWidth < 576) {
            return {
                ...config,
                legend: {
                    ...config.legend,
                    visible: false,
                },
                title: config.title
                    ? {
                          ...config.title,
                          font: {
                              ...config.title.font,
                              size: 14,
                          },
                      }
                    : config.title,
            };
        }

        // Tablet breakpoint
        if (containerWidth < 768) {
            return {
                ...config,
                legend: {
                    ...config.legend,
                    visible: true,
                    orientation: 'horizontal',
                },
                title: config.title
                    ? {
                          ...config.title,
                          font: {
                              ...config.title.font,
                              size: 16,
                          },
                      }
                    : config.title,
            };
        }

        // Desktop - no changes needed
        return config;
    }

    /**
     * Enable drill-down functionality for chart
     *
     * @param config - Base chart configuration
     * @param onPointClick - Click handler for drill-down
     * @returns Chart configuration with drill-down enabled
     */
    public static enableDrillDown<T extends IBarChartOptions>(
        config: T,
        onPointClick: (e: any) => void
    ): T {
        return {
            ...config,
            onPointClick,
            commonSeriesSettings: {
                ...config.commonSeriesSettings,
                point: {
                    ...config.commonSeriesSettings?.point,
                    hoverStyle: {
                        ...config.commonSeriesSettings?.point?.hoverStyle,
                        border: {
                            visible: true,
                            width: 2,
                        },
                    },
                },
            },
        };
    }

    // ========================================================================
    // CONFIGURATION MERGING UTILITIES
    // ========================================================================

    /**
     * Deep merge chart options
     * Merges custom options into base configuration
     *
     * @param baseConfig - Base configuration object
     * @param customConfig - Custom configuration to merge
     * @returns Merged configuration
     *
     * @example
     * const merged = ChartConfigFactory.mergeChartOptions(baseConfig, {
     *   title: { text: 'My Chart' },
     *   animation: { duration: 500 }
     * });
     */
    public static mergeChartOptions<T extends IBarChartOptions | IGaugeOptions>(
        baseConfig: T,
        customConfig: Partial<T>
    ): T {
        // Simple deep merge implementation
        const result = { ...baseConfig };

        for (const key in customConfig) {
            if (customConfig.hasOwnProperty(key)) {
                const customValue = customConfig[key];
                const baseValue = baseConfig[key];

                if (
                    customValue &&
                    typeof customValue === 'object' &&
                    !Array.isArray(customValue) &&
                    baseValue &&
                    typeof baseValue === 'object' &&
                    !Array.isArray(baseValue)
                ) {
                    // Recursively merge nested objects
                    (result as any)[key] = {
                        ...baseValue,
                        ...customValue,
                    };
                } else {
                    // Direct assignment for primitives and arrays
                    (result as any)[key] = customValue;
                }
            }
        }

        return result;
    }

    /**
     * Override defaults with custom configuration
     * Similar to merge but gives priority to custom config
     *
     * @param defaults - Default configuration
     * @param overrides - Configuration overrides
     * @returns Final configuration with overrides applied
     */
    public static overrideDefaults<T extends IBarChartOptions | IGaugeOptions>(
        defaults: T,
        overrides: Partial<T>
    ): T {
        return ChartConfigFactory.mergeChartOptions(defaults, overrides);
    }

    // ========================================================================
    // SPECIALIZED CONFIGURATION HELPERS
    // ========================================================================

    /**
     * Create configuration for time-series chart
     *
     * @param options - Optional partial configuration
     * @returns Time-series chart configuration
     */
    public static createTimeSeriesConfig(
        options: Partial<IBarChartOptions> = {}
    ): IBarChartOptions {
        const baseConfig = ChartConfigFactory.createLineChartConfig({
            argumentAxis: {
                type: 'datetime' as any,
                label: {
                    format: 'shortDate',
                },
                grid: {
                    visible: true,
                },
            },
        });

        return ChartConfigFactory.mergeChartOptions(baseConfig, options);
    }

    /**
     * Create configuration for comparison chart (multiple series)
     *
     * @param options - Optional partial configuration
     * @returns Comparison chart configuration
     */
    public static createComparisonConfig(
        options: Partial<IBarChartOptions> = {}
    ): IBarChartOptions {
        const baseConfig = ChartConfigFactory.createBarChartConfig({
            legend: {
                ...DEFAULT_LEGEND_CONFIG,
                visible: true,
            },
            tooltip: {
                ...DEFAULT_TOOLTIP_CONFIG,
                shared: true,
            },
        });

        return ChartConfigFactory.mergeChartOptions(baseConfig, options);
    }

    /**
     * Create minimal chart configuration (no legends, titles, etc.)
     *
     * @param chartType - Type of chart to create
     * @returns Minimal chart configuration
     */
    public static createMinimalConfig(
        chartType: 'bar' | 'line' | 'gauge' = 'bar'
    ): IBarChartOptions | IGaugeOptions {
        if (chartType === 'gauge') {
            return ChartConfigFactory.createGaugeConfig({
                title: undefined,
                export: {
                    enabled: false,
                },
            });
        }

        const baseConfig =
            chartType === 'line'
                ? ChartConfigFactory.createLineChartConfig()
                : ChartConfigFactory.createBarChartConfig();

        return {
            ...baseConfig,
            title: undefined,
            legend: {
                ...baseConfig.legend,
                visible: false,
            },
            export: {
                enabled: false,
            },
        };
    }

    /**
     * Create print-friendly chart configuration
     *
     * @param config - Base configuration
     * @returns Print-friendly configuration
     */
    public static createPrintConfig<T extends IBarChartOptions | IGaugeOptions>(
        config: T
    ): T {
        return {
            ...config,
            animation: {
                ...config.animation,
                enabled: false,
            },
            export: {
                ...config.export,
                enabled: false,
            },
        };
    }
}

/**
 * Export factory and helper functions
 */
export default ChartConfigFactory;

/**
 * Convenience function to create bar chart config
 */
export const createBarChart = ChartConfigFactory.createBarChartConfig.bind(
    ChartConfigFactory
);

/**
 * Convenience function to create gauge config
 */
export const createGauge = ChartConfigFactory.createGaugeConfig.bind(ChartConfigFactory);

/**
 * Convenience function to create supplier chart config
 */
export const createSupplierChart = ChartConfigFactory.createSupplierChartConfig.bind(
    ChartConfigFactory
);

/**
 * Convenience function to apply theme
 */
export const applyTheme = ChartConfigFactory.applyModernTheme.bind(ChartConfigFactory);

/**
 * Convenience function to merge options
 */
export const mergeOptions = ChartConfigFactory.mergeChartOptions.bind(ChartConfigFactory);
