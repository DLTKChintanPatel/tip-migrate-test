/**
 * Bar and Line Chart Defaults Configuration
 *
 * Reusable configuration factory functions for DevExtreme bar and line charts.
 * Provides enhanced visual presentation while maintaining backward compatibility.
 *
 * @version 1.0.0
 * @created 2025-10-28
 */

import { defaultChartTheme, materialColorPalette } from './chart-themes.config';

/**
 * Interface for chart details
 */
export interface ChartDetails {
  chartId: number;
  chartName?: string;
  chartType?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
}

/**
 * Interface for bar/line chart options
 */
export interface BarLineChartOptions {
  dataSource?: any;
  palette?: string[];
  commonSeriesSettings?: any;
  series?: any;
  seriesTemplate?: any;
  argumentAxis?: any;
  valueAxis?: any;
  legend?: any;
  tooltip?: any;
  title?: any;
  export?: any;
  animation?: any;
  onPointClick?: (e: any) => void;
}

/**
 * Get enhanced animation configuration
 */
export function getAnimationConfig(): any {
  return {
    enabled: true,
    duration: 800,
    easing: 'easeOutCubic',
  };
}

/**
 * Get enhanced tooltip configuration with rich formatting
 */
export function getEnhancedTooltipConfig(): any {
  return {
    enabled: true,
    shared: false,
    customizeTooltip: (pointInfo: any) => {
      // Format the value with proper number formatting
      const formatValue = (value: number): string => {
        if (value === null || value === undefined) {
          return 'N/A';
        }
        // Format numbers with thousand separators
        return value.toLocaleString('en-US', {
          minimumFractionDigits: 0,
          maximumFractionDigits: 2,
        });
      };

      // Format the argument (usually a date or category)
      const formatArgument = (arg: any): string => {
        if (arg instanceof Date) {
          return arg.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          });
        }
        return String(arg);
      };

      return {
        text: `<div style="padding: 8px 12px;">
          <div style="font-weight: 600; margin-bottom: 4px; color: ${materialColorPalette.text.primary};">
            ${pointInfo.seriesName || formatArgument(pointInfo.argument)}
          </div>
          <div style="font-size: 14px; color: ${materialColorPalette.text.secondary};">
            ${pointInfo.valueText || formatValue(pointInfo.value)}
          </div>
        </div>`,
      };
    },
    font: {
      family: defaultChartTheme.typography.fontFamilies.primary,
      size: 13,
      color: materialColorPalette.text.primary,
    },
    border: {
      width: 1,
      color: materialColorPalette.border.light,
    },
    color: materialColorPalette.background.elevated,
    shadow: {
      opacity: 0.15,
      offsetX: 0,
      offsetY: 2,
      blur: 8,
    },
  };
}

/**
 * Get enhanced legend configuration
 */
export function getEnhancedLegendConfig(): any {
  return {
    verticalAlignment: 'bottom',
    horizontalAlignment: 'center',
    visible: false,
    hoverMode: 'includePoints',
    font: {
      family: defaultChartTheme.typography.fontFamilies.primary,
      size: 12,
      color: materialColorPalette.text.secondary,
    },
    itemTextPosition: 'right',
    margin: {
      top: 20,
      bottom: 10,
    },
  };
}

/**
 * Get enhanced export configuration
 */
export function getEnhancedExportConfig(chartName: string = 'Chart'): any {
  return {
    enabled: false, // Keep disabled by default to match existing behavior
    fileName: `${chartName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}`,
    formats: ['PNG', 'PDF', 'SVG'],
    printingEnabled: true,
  };
}

/**
 * Get enhanced argument axis configuration
 */
export function getEnhancedArgumentAxisConfig(
  xAxisLabel?: string,
  variableLabels?: any
): any {
  const labelText =
    variableLabels && variableLabels[0] && variableLabels[0][xAxisLabel]
      ? variableLabels[0][xAxisLabel]
      : xAxisLabel || '';

  return {
    title: {
      text: labelText,
      font: {
        family: defaultChartTheme.typography.fontFamilies.primary,
        size: 14,
        weight: 500,
        color: materialColorPalette.text.primary,
      },
    },
    label: {
      displayMode: 'rotate',
      rotationAngle: 45,
      font: {
        family: defaultChartTheme.typography.fontFamilies.primary,
        size: 11,
        color: materialColorPalette.text.secondary,
      },
    },
    grid: {
      visible: true,
      color: materialColorPalette.border.light,
      width: 1,
      opacity: 0.5,
    },
    tick: {
      visible: true,
      color: materialColorPalette.border.medium,
    },
  };
}

/**
 * Get enhanced value axis configuration
 */
export function getEnhancedValueAxisConfig(
  yAxisLabel?: string,
  variableLabels?: any
): any {
  const labelText =
    variableLabels && variableLabels[0] && variableLabels[0][yAxisLabel]
      ? variableLabels[0][yAxisLabel]
      : yAxisLabel || '';

  return {
    title: {
      text: labelText,
      font: {
        family: defaultChartTheme.typography.fontFamilies.primary,
        size: 14,
        weight: 500,
        color: materialColorPalette.text.primary,
      },
    },
    label: {
      font: {
        family: defaultChartTheme.typography.fontFamilies.primary,
        size: 11,
        color: materialColorPalette.text.secondary,
      },
      customizeText: (e: any) => {
        // Format large numbers with K/M suffixes
        if (Math.abs(e.value) >= 1000000) {
          return (e.value / 1000000).toFixed(1) + 'M';
        } else if (Math.abs(e.value) >= 1000) {
          return (e.value / 1000).toFixed(1) + 'K';
        }
        return e.valueText;
      },
    },
    grid: {
      visible: true,
      color: materialColorPalette.border.light,
      width: 1,
      opacity: 0.5,
    },
    tick: {
      visible: true,
      color: materialColorPalette.border.medium,
    },
  };
}

/**
 * Get enhanced common series settings for bar charts
 */
export function getEnhancedBarSeriesSettings(): any {
  return {
    argumentField: 'Time',
    valueField: 'xAxisField',
    type: 'bar',
    hoverMode: 'allSeriesPoints',
    selectionMode: 'allSeriesPoints',
    barPadding: 0.3,
    cornerRadius: 4,
    hoverStyle: {
      hatching: {
        direction: 'none',
      },
      border: {
        visible: true,
        width: 2,
        color: materialColorPalette.primaryDark,
      },
    },
    selectionStyle: {
      hatching: {
        direction: 'none',
      },
      border: {
        visible: true,
        width: 3,
        color: materialColorPalette.primary,
      },
    },
  };
}

/**
 * Get enhanced common series settings for line charts
 */
export function getEnhancedLineSeriesSettings(): any {
  return {
    argumentField: 'Time',
    valueField: 'xAxisField',
    type: 'line',
    hoverMode: 'allSeriesPoints',
    selectionMode: 'allSeriesPoints',
    width: 3,
    point: {
      size: 8,
      symbol: 'circle',
      hoverStyle: {
        size: 12,
        border: {
          visible: true,
          width: 2,
          color: materialColorPalette.background.primary,
        },
      },
    },
    hoverStyle: {
      width: 4,
      hatching: {
        direction: 'none',
      },
    },
    selectionStyle: {
      width: 4,
      hatching: {
        direction: 'none',
      },
    },
  };
}

/**
 * Get enhanced title configuration
 */
export function getEnhancedTitleConfig(chartName?: string): any {
  return {
    text: chartName || 'CHART',
    font: {
      family: defaultChartTheme.typography.fontFamilies.primary,
      size: 18,
      weight: 600,
      color: materialColorPalette.text.primary,
    },
    margin: {
      bottom: 20,
    },
  };
}

/**
 * Factory function to create enhanced bar/line chart options
 */
export function createEnhancedChartOptions(
  chartDetails: ChartDetails,
  dataSource: any,
  variableLabels?: any,
  onPointClickHandler?: (e: any) => void
): BarLineChartOptions {
  const isLineChart = chartDetails.chartType === 'line';

  const options: BarLineChartOptions = {
    dataSource: dataSource,
    palette: materialColorPalette.accent,
    animation: getAnimationConfig(),
    commonSeriesSettings: isLineChart
      ? getEnhancedLineSeriesSettings()
      : getEnhancedBarSeriesSettings(),
    argumentAxis: getEnhancedArgumentAxisConfig(
      chartDetails.xAxisLabel,
      variableLabels
    ),
    valueAxis: getEnhancedValueAxisConfig(
      chartDetails.yAxisLabel,
      variableLabels
    ),
    title: getEnhancedTitleConfig(chartDetails.chartName),
    legend: getEnhancedLegendConfig(),
    tooltip: getEnhancedTooltipConfig(),
    export: getEnhancedExportConfig(chartDetails.chartName),
  };

  // Add series configuration for line charts
  if (isLineChart) {
    options.series = {
      argumentField: 'Time',
      valueField: 'xAxisField',
    };
  } else {
    options.seriesTemplate = {
      nameField: 'Time',
    };
  }

  // Add click handler if provided
  if (onPointClickHandler) {
    options.onPointClick = onPointClickHandler;
  }

  return options;
}

/**
 * Merge custom options with enhanced defaults
 */
export function mergeChartOptions(
  enhancedOptions: BarLineChartOptions,
  customOptions: Partial<BarLineChartOptions>
): BarLineChartOptions {
  return {
    ...enhancedOptions,
    ...customOptions,
    // Deep merge for nested objects
    commonSeriesSettings: {
      ...enhancedOptions.commonSeriesSettings,
      ...customOptions.commonSeriesSettings,
    },
    argumentAxis: {
      ...enhancedOptions.argumentAxis,
      ...customOptions.argumentAxis,
    },
    valueAxis: {
      ...enhancedOptions.valueAxis,
      ...customOptions.valueAxis,
    },
    legend: {
      ...enhancedOptions.legend,
      ...customOptions.legend,
    },
    tooltip: {
      ...enhancedOptions.tooltip,
      ...customOptions.tooltip,
    },
    export: {
      ...enhancedOptions.export,
      ...customOptions.export,
    },
  };
}

/**
 * Export all configuration functions
 */
export default {
  createEnhancedChartOptions,
  mergeChartOptions,
  getAnimationConfig,
  getEnhancedTooltipConfig,
  getEnhancedLegendConfig,
  getEnhancedExportConfig,
  getEnhancedArgumentAxisConfig,
  getEnhancedValueAxisConfig,
  getEnhancedBarSeriesSettings,
  getEnhancedLineSeriesSettings,
  getEnhancedTitleConfig,
};
