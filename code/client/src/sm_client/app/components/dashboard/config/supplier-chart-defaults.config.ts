/**
 * Supplier Chart Defaults Configuration
 *
 * Supplier-specific chart configurations for quality and delivery performance metrics.
 * Provides enhanced visualizations with modern color palettes, clear data labels,
 * improved tooltips, and export functionality tailored for supplier reporting needs.
 *
 * @version 1.0.0
 * @created 2025-10-28
 */

import { defaultChartTheme, materialColorPalette, getDevExtremeChartConfig } from './chart-themes.config';

/**
 * Supplier chart type enumeration
 */
export enum SupplierChartType {
  QUALITY = 'quality',
  DELIVERY = 'delivery'
}

/**
 * Color palettes for supplier performance charts
 */
export const supplierChartColors = {
  quality: {
    primary: materialColorPalette.semantic.success,      // Green for quality
    gradient: [materialColorPalette.semantic.success, materialColorPalette.secondaryLight],
    background: materialColorPalette.background.primary,
    text: materialColorPalette.text.primary,
    grid: materialColorPalette.border.light,
    excellent: '#388e3c',  // Dark green for excellent ratings
    good: '#66bb6a',       // Medium green for good ratings
    fair: '#f57c00',       // Orange for fair ratings
    poor: '#c62828',       // Red for poor ratings
  },
  delivery: {
    primary: materialColorPalette.primary,               // Blue for delivery
    gradient: [materialColorPalette.primary, materialColorPalette.primaryLight],
    background: materialColorPalette.background.primary,
    text: materialColorPalette.text.primary,
    grid: materialColorPalette.border.light,
    onTime: '#388e3c',     // Green for on-time deliveries
    late: '#c62828',       // Red for late deliveries
    early: '#1976d2',      // Blue for early deliveries
    critical: '#f57c00',   // Orange for critical delays
  },
};

/**
 * Tooltip configuration for supplier charts
 */
export const supplierTooltipConfig = {
  enabled: true,
  shared: false,
  format: {
    type: 'fixedPoint',
    precision: 1,
  },
  font: {
    family: defaultChartTheme.typography.fontFamilies.primary,
    size: parseInt(defaultChartTheme.typography.fontSizes.sm),
    color: defaultChartTheme.colors.text.primary,
  },
  border: {
    visible: true,
    width: 1,
    color: defaultChartTheme.colors.border.medium,
  },
  shadow: {
    opacity: 0.15,
    blur: 8,
    offsetX: 0,
    offsetY: 2,
  },
  paddingLeftRight: 12,
  paddingTopBottom: 8,
};

/**
 * Legend configuration for supplier charts
 */
export const supplierLegendConfig = {
  verticalAlignment: 'bottom',
  horizontalAlignment: 'center',
  orientation: 'horizontal',
  itemTextPosition: 'right',
  font: {
    family: defaultChartTheme.typography.fontFamilies.primary,
    size: parseInt(defaultChartTheme.typography.fontSizes.sm),
    weight: defaultChartTheme.typography.fontWeights.medium,
    color: defaultChartTheme.colors.text.secondary,
  },
  hoverMode: 'includePoints',
  markerSize: 14,
  rowItemSpacing: 8,
  columnItemSpacing: 20,
  paddingLeftRight: 10,
  paddingTopBottom: 10,
};

/**
 * Title configuration for supplier charts
 */
export const supplierTitleConfig = {
  font: {
    family: defaultChartTheme.typography.fontFamilies.primary,
    size: parseInt(defaultChartTheme.typography.fontSizes.lg),
    weight: defaultChartTheme.typography.fontWeights.semibold,
    color: defaultChartTheme.colors.text.primary,
  },
  margin: {
    top: 10,
    bottom: 20,
    left: 0,
    right: 0,
  },
  horizontalAlignment: 'center',
  verticalAlignment: 'top',
};

/**
 * Export configuration for supplier reporting
 */
export const supplierExportConfig = {
  enabled: true,
  formats: ['PNG', 'PDF', 'SVG'],
  fileName: 'supplier-performance-report',
  backgroundColor: materialColorPalette.background.primary,
  printingEnabled: true,
  svgToCanvas: (svg: any, canvas: any) => {
    // Custom SVG to Canvas conversion for better quality exports
    return svg;
  },
};

/**
 * Value axis configuration for performance ratings
 */
export const performanceValueAxisConfig = {
  showZero: true,
  allowDecimals: true,
  title: {
    text: 'Performance Rating',
    font: {
      family: defaultChartTheme.typography.fontFamilies.primary,
      size: parseInt(defaultChartTheme.typography.fontSizes.sm),
      weight: defaultChartTheme.typography.fontWeights.medium,
      color: defaultChartTheme.colors.text.secondary,
    },
  },
  label: {
    format: {
      type: 'fixedPoint',
      precision: 0,
    },
    font: {
      family: defaultChartTheme.typography.fontFamilies.primary,
      size: parseInt(defaultChartTheme.typography.fontSizes.sm),
      color: defaultChartTheme.colors.text.secondary,
    },
  },
  grid: {
    visible: true,
    color: defaultChartTheme.colors.border.light,
    opacity: 0.5,
  },
  minorGrid: {
    visible: false,
  },
  tick: {
    visible: true,
    color: defaultChartTheme.colors.border.medium,
  },
  minorTick: {
    visible: false,
  },
};

/**
 * Argument axis configuration for time periods
 */
export const timeArgumentAxisConfig = {
  label: {
    font: {
      family: defaultChartTheme.typography.fontFamilies.primary,
      size: parseInt(defaultChartTheme.typography.fontSizes.sm),
      color: defaultChartTheme.colors.text.secondary,
    },
    overlappingBehavior: 'rotate',
    rotationAngle: -45,
  },
  grid: {
    visible: false,
  },
  tick: {
    visible: true,
    color: defaultChartTheme.colors.border.medium,
  },
  title: {
    text: 'Period',
    font: {
      family: defaultChartTheme.typography.fontFamilies.primary,
      size: parseInt(defaultChartTheme.typography.fontSizes.sm),
      weight: defaultChartTheme.typography.fontWeights.medium,
      color: defaultChartTheme.colors.text.secondary,
    },
  },
};

/**
 * Common series settings for quality charts
 */
export const qualitySeriesSettings = {
  argumentField: 'label',
  type: 'line',
  hoverMode: 'allArgumentPoints',
  selectionMode: 'allArgumentPoints',
  point: {
    size: 10,
    symbol: 'circle',
    visible: true,
    hoverStyle: {
      size: 14,
      border: {
        visible: true,
        width: 3,
        color: materialColorPalette.background.primary,
      },
    },
    selectionStyle: {
      size: 14,
      border: {
        visible: true,
        width: 3,
        color: materialColorPalette.background.primary,
      },
    },
  },
  label: {
    visible: true,
    backgroundColor: 'transparent',
    format: {
      type: 'fixedPoint',
      precision: 0,
    },
    font: {
      family: defaultChartTheme.typography.fontFamilies.primary,
      size: parseInt(defaultChartTheme.typography.fontSizes.xs),
      weight: defaultChartTheme.typography.fontWeights.semibold,
      color: defaultChartTheme.colors.text.primary,
    },
    border: {
      visible: false,
    },
    position: 'outside',
    rotationAngle: 0,
    alignment: 'center',
  },
  width: 3,
  color: supplierChartColors.quality.primary,
  selectionStyle: {
    width: 5,
  },
  hoverStyle: {
    width: 5,
  },
};

/**
 * Common series settings for delivery charts
 */
export const deliverySeriesSettings = {
  argumentField: 'label',
  type: 'line',
  hoverMode: 'allArgumentPoints',
  selectionMode: 'allArgumentPoints',
  point: {
    size: 10,
    symbol: 'triangleDown',
    visible: true,
    hoverStyle: {
      size: 14,
      border: {
        visible: true,
        width: 3,
        color: materialColorPalette.background.primary,
      },
    },
    selectionStyle: {
      size: 14,
      border: {
        visible: true,
        width: 3,
        color: materialColorPalette.background.primary,
      },
    },
  },
  label: {
    visible: true,
    backgroundColor: 'transparent',
    format: {
      type: 'fixedPoint',
      precision: 0,
    },
    font: {
      family: defaultChartTheme.typography.fontFamilies.primary,
      size: parseInt(defaultChartTheme.typography.fontSizes.xs),
      weight: defaultChartTheme.typography.fontWeights.semibold,
      color: defaultChartTheme.colors.text.primary,
    },
    border: {
      visible: false,
    },
    position: 'outside',
    rotationAngle: 0,
    alignment: 'center',
  },
  width: 3,
  color: supplierChartColors.delivery.primary,
  selectionStyle: {
    width: 5,
  },
  hoverStyle: {
    width: 5,
  },
};

/**
 * Get enhanced tooltip configuration for supplier charts
 */
export function getSupplierTooltipConfig(chartType: SupplierChartType, customText?: (pointInfo: any) => string) {
  const baseConfig = { ...supplierTooltipConfig };

  if (customText) {
    baseConfig['customizeTooltip'] = customText;
  } else {
    // Default tooltip customization based on chart type
    baseConfig['customizeTooltip'] = (pointInfo: any) => {
      const value = pointInfo.value || pointInfo.originalValue;
      const label = pointInfo.argument || pointInfo.argumentText;

      if (chartType === SupplierChartType.QUALITY) {
        let performanceLevel = 'Good';
        if (value >= 90) performanceLevel = 'Excellent';
        else if (value >= 70) performanceLevel = 'Good';
        else if (value >= 50) performanceLevel = 'Fair';
        else performanceLevel = 'Poor';

        return {
          text: `Period: ${label}\nQuality Rating: ${value}%\nPerformance: ${performanceLevel}`,
        };
      } else {
        let deliveryStatus = 'On Time';
        if (value >= 95) deliveryStatus = 'Excellent';
        else if (value >= 85) deliveryStatus = 'On Time';
        else if (value >= 70) deliveryStatus = 'Delayed';
        else deliveryStatus = 'Critical';

        return {
          text: `Period: ${label}\nDelivery Rating: ${value}%\nStatus: ${deliveryStatus}`,
        };
      }
    };
  }

  return baseConfig;
}

/**
 * Get performance-based color for data points
 */
export function getPerformanceColor(value: number, chartType: SupplierChartType): string {
  if (chartType === SupplierChartType.QUALITY) {
    if (value >= 90) return supplierChartColors.quality.excellent;
    if (value >= 70) return supplierChartColors.quality.good;
    if (value >= 50) return supplierChartColors.quality.fair;
    return supplierChartColors.quality.poor;
  } else {
    if (value >= 95) return supplierChartColors.delivery.onTime;
    if (value >= 85) return supplierChartColors.delivery.early;
    if (value >= 70) return supplierChartColors.delivery.critical;
    return supplierChartColors.delivery.late;
  }
}

/**
 * Get complete chart configuration for quality performance
 */
export function getQualityChartDefaults(chartId: string, item: any, dataSource: any) {
  const chartTitle = 'Quality Performance';
  const supNumName = item.supplierName
    ? `${item.supplier} - ${item.supplierName}`
    : item.supplier;
  const caption = item.siteCode
    ? `${item.siteCode} - ${supNumName}`
    : supNumName;
  const fieldName = 'qualityRating';

  return {
    dataSource: dataSource,
    palette: [supplierChartColors.quality.primary],
    commonSeriesSettings: qualitySeriesSettings,
    series: [{
      valueField: fieldName,
      name: caption,
      color: supplierChartColors.quality.primary,
    }],
    title: {
      text: chartTitle,
      ...supplierTitleConfig,
    },
    legend: supplierLegendConfig,
    export: {
      ...supplierExportConfig,
      fileName: `quality-performance-${item.supplier}-${chartId}`,
    },
    valueAxis: performanceValueAxisConfig,
    argumentAxis: timeArgumentAxisConfig,
    tooltip: getSupplierTooltipConfig(SupplierChartType.QUALITY),
    animation: {
      enabled: true,
      duration: defaultChartTheme.animation.durations.normal,
      easing: defaultChartTheme.animation.easing.standard,
      maxPointCountSupported: 300,
    },
    loadingIndicator: {
      enabled: true,
      font: {
        family: defaultChartTheme.typography.fontFamilies.primary,
        size: parseInt(defaultChartTheme.typography.fontSizes.base),
      },
    },
    adaptiveLayout: {
      width: 450,
      height: 300,
      keepLabels: true,
    },
    size: {
      height: 400,
    },
  };
}

/**
 * Get complete chart configuration for delivery performance
 */
export function getDeliveryChartDefaults(chartId: string, item: any, dataSource: any) {
  const chartTitle = 'Delivery Performance';
  const supNumName = item.supplierName
    ? `${item.supplier} - ${item.supplierName}`
    : item.supplier;
  const caption = item.siteCode
    ? `${item.siteCode} - ${supNumName}`
    : supNumName;
  const fieldName = 'deliveryRating';

  return {
    dataSource: dataSource,
    palette: [supplierChartColors.delivery.primary],
    commonSeriesSettings: deliverySeriesSettings,
    series: [{
      valueField: fieldName,
      name: caption,
      color: supplierChartColors.delivery.primary,
    }],
    title: {
      text: chartTitle,
      ...supplierTitleConfig,
    },
    legend: supplierLegendConfig,
    export: {
      ...supplierExportConfig,
      fileName: `delivery-performance-${item.supplier}-${chartId}`,
    },
    valueAxis: performanceValueAxisConfig,
    argumentAxis: timeArgumentAxisConfig,
    tooltip: getSupplierTooltipConfig(SupplierChartType.DELIVERY),
    animation: {
      enabled: true,
      duration: defaultChartTheme.animation.durations.normal,
      easing: defaultChartTheme.animation.easing.standard,
      maxPointCountSupported: 300,
    },
    loadingIndicator: {
      enabled: true,
      font: {
        family: defaultChartTheme.typography.fontFamilies.primary,
        size: parseInt(defaultChartTheme.typography.fontSizes.base),
      },
    },
    adaptiveLayout: {
      width: 450,
      height: 300,
      keepLabels: true,
    },
    size: {
      height: 400,
    },
  };
}

/**
 * Get binding options for chart data source
 */
export function getChartBindingOptions(chartId: string, chartType: SupplierChartType): any {
  const dataSourcePath = chartType === SupplierChartType.QUALITY
    ? `supplierPerformanceQualityChartDataSource.chart${chartId}`
    : `supplierPerformanceDeliveryChartDataSource.chart${chartId}`;

  return {
    dataSource: dataSourcePath,
  };
}

/**
 * Point click event handler for supplier charts
 */
export function handleChartPointClick(e: any): void {
  e.target.select();
}

/**
 * Export all supplier chart configurations
 */
export default {
  SupplierChartType,
  supplierChartColors,
  supplierTooltipConfig,
  supplierLegendConfig,
  supplierTitleConfig,
  supplierExportConfig,
  performanceValueAxisConfig,
  timeArgumentAxisConfig,
  qualitySeriesSettings,
  deliverySeriesSettings,
  getSupplierTooltipConfig,
  getPerformanceColor,
  getQualityChartDefaults,
  getDeliveryChartDefaults,
  getChartBindingOptions,
  handleChartPointClick,
};
