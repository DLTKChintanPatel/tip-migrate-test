/**
 * Gauge Chart Defaults Configuration
 *
 * TypeScript configuration for circular gauge chart styling and behavior.
 * Provides reusable configuration patterns for gauge charts with modern design,
 * alarm range functionality, and performance indicators.
 *
 * @version 1.0.0
 * @created 2025-01-28
 */

import { defaultChartTheme, materialColorPalette } from './chart-themes.config';

/**
 * Gauge scale configuration interface
 */
export interface GaugeScaleConfig {
  startValue: number;
  endValue: number;
  tickInterval?: number;
  minorTickInterval?: number;
  label?: {
    useRangeColors?: boolean;
    customizeText?: (arg: any) => string;
    font?: {
      family?: string;
      size?: number;
      color?: string;
      weight?: number;
    };
  };
  tick?: {
    color?: string;
    length?: number;
    width?: number;
  };
  minorTick?: {
    color?: string;
    length?: number;
    width?: number;
    visible?: boolean;
  };
}

/**
 * Gauge range configuration interface
 */
export interface GaugeRange {
  startValue: number;
  endValue: number;
  color: string;
}

/**
 * Gauge range container configuration interface
 */
export interface GaugeRangeContainerConfig {
  palette?: string | string[];
  ranges: GaugeRange[];
  backgroundColor?: string;
  width?: number;
  offset?: number;
}

/**
 * Gauge value indicator configuration interface
 */
export interface GaugeValueIndicatorConfig {
  type?: string;
  color?: string;
  baseValue?: number;
  size?: number;
  indentFromCenter?: number;
  width?: number;
  secondColor?: string;
  secondFraction?: number;
  spindleSize?: number;
  spindleGapSize?: number;
}

/**
 * Gauge subvalue indicator configuration interface
 */
export interface GaugeSubvalueIndicatorConfig {
  type?: string;
  color?: string;
  text?: {
    format?: string;
    font?: {
      family?: string;
      size?: number;
      color?: string;
      weight?: number;
    };
    customizeText?: (arg: any) => string;
  };
  offset?: number;
}

/**
 * Gauge geometry configuration interface
 */
export interface GaugeGeometryConfig {
  startAngle?: number;
  endAngle?: number;
}

/**
 * Gauge animation configuration interface
 */
export interface GaugeAnimationConfig {
  enabled: boolean;
  duration?: number;
  easing?: string;
}

/**
 * Complete gauge chart options interface
 */
export interface GaugeChartOptions {
  scale: GaugeScaleConfig;
  rangeContainer: GaugeRangeContainerConfig;
  valueIndicator?: GaugeValueIndicatorConfig;
  subvalueIndicator?: GaugeSubvalueIndicatorConfig;
  geometry?: GaugeGeometryConfig;
  animation?: GaugeAnimationConfig;
  title?: {
    text?: string;
    font?: {
      family?: string;
      size?: number;
      color?: string;
      weight?: number;
    };
  };
  export?: {
    enabled: boolean;
  };
  value: number;
}

/**
 * Alarm range thresholds interface
 */
export interface AlarmRangeThresholds {
  alarmLow: number;
  alertLow: number;
  alertHigh: number;
  alarmHigh: number;
}

/**
 * Default gauge scale configuration with modern styling
 */
export const defaultGaugeScale: Partial<GaugeScaleConfig> = {
  tickInterval: 10,
  minorTickInterval: 5,
  label: {
    useRangeColors: true,
    font: {
      family: defaultChartTheme.typography.fontFamilies.primary,
      size: 12,
      weight: defaultChartTheme.typography.fontWeights.medium,
    },
  },
  tick: {
    color: materialColorPalette.text.secondary,
    length: 8,
    width: 2,
  },
  minorTick: {
    color: materialColorPalette.text.tertiary,
    length: 5,
    width: 1,
    visible: true,
  },
};

/**
 * Default gauge value indicator configuration
 */
export const defaultValueIndicator: GaugeValueIndicatorConfig = {
  type: 'twoColorNeedle',
  color: materialColorPalette.primary,
  secondColor: materialColorPalette.primaryDark,
  secondFraction: 0.4,
  spindleSize: 12,
  spindleGapSize: 8,
  width: 3,
};

/**
 * Default gauge subvalue indicator configuration (displays numeric value)
 */
export const defaultSubvalueIndicator: GaugeSubvalueIndicatorConfig = {
  type: 'textCloud',
  text: {
    format: 'fixedPoint',
    font: {
      family: defaultChartTheme.typography.fontFamilies.primary,
      size: 18,
      color: materialColorPalette.text.primary,
      weight: defaultChartTheme.typography.fontWeights.semibold,
    },
  },
  offset: -8,
};

/**
 * Default gauge geometry for optimal readability
 * 225 degrees provides a semi-circular gauge view
 */
export const defaultGaugeGeometry: GaugeGeometryConfig = {
  startAngle: 225,
  endAngle: -45,
};

/**
 * Default gauge animation configuration
 */
export const defaultGaugeAnimation: GaugeAnimationConfig = {
  enabled: true,
  duration: 600,
  easing: 'easeOutCubic',
};

/**
 * Default gauge title configuration
 */
export const defaultGaugeTitle = {
  font: {
    family: defaultChartTheme.typography.fontFamilies.primary,
    size: 16,
    color: materialColorPalette.text.primary,
    weight: defaultChartTheme.typography.fontWeights.semibold,
  },
};

/**
 * Alarm range color mapping using theme colors
 */
export const alarmRangeColors = {
  critical: materialColorPalette.semantic.error,     // Red for critical/alarm zones
  warning: materialColorPalette.semantic.warning,    // Orange for warning/alert zones
  normal: materialColorPalette.semantic.success,     // Green for normal operation zone
};

/**
 * Generate alarm ranges with proper color coding
 * Red-Yellow-Green-Yellow-Red pattern for alarm zones
 */
export function generateAlarmRanges(
  thresholds: AlarmRangeThresholds,
  startValue: number,
  endValue: number
): GaugeRange[] {
  return [
    {
      startValue: startValue,
      endValue: thresholds.alarmLow,
      color: alarmRangeColors.critical, // Red - Below alarm low
    },
    {
      startValue: thresholds.alarmLow,
      endValue: thresholds.alertLow,
      color: alarmRangeColors.warning, // Orange - Below alert low
    },
    {
      startValue: thresholds.alertLow,
      endValue: thresholds.alertHigh,
      color: alarmRangeColors.normal, // Green - Normal range
    },
    {
      startValue: thresholds.alertHigh,
      endValue: thresholds.alarmHigh,
      color: alarmRangeColors.warning, // Orange - Above alert high
    },
    {
      startValue: thresholds.alarmHigh,
      endValue: endValue,
      color: alarmRangeColors.critical, // Red - Above alarm high
    },
  ];
}

/**
 * Calculate optimal scale range based on data value and thresholds
 */
export function calculateScaleRange(
  indicatorValue: number,
  thresholds: AlarmRangeThresholds
): { startValue: number; endValue: number } {
  let startValue = 0;
  let endValue = 100;

  if (indicatorValue !== null && indicatorValue !== undefined) {
    // Calculate start value with padding
    startValue =
      indicatorValue < thresholds.alarmLow
        ? indicatorValue - 10
        : thresholds.alarmLow - 10;

    // Calculate end value with padding
    endValue =
      indicatorValue > thresholds.alarmHigh
        ? indicatorValue + 10
        : thresholds.alarmHigh + 10;

    // Ensure start value is not negative
    startValue = startValue < 0 ? 0 : startValue;
  }

  return { startValue, endValue };
}

/**
 * Create complete gauge options with modern styling and alarm ranges
 */
export function createGaugeOptions(
  indicatorValue: number,
  thresholds: AlarmRangeThresholds,
  chartName?: string,
  customOptions?: Partial<GaugeChartOptions>
): GaugeChartOptions {
  // Calculate scale range
  const { startValue, endValue } = calculateScaleRange(indicatorValue, thresholds);

  // Generate alarm ranges
  const ranges = generateAlarmRanges(thresholds, startValue, endValue);

  // Build complete options
  const gaugeOptions: GaugeChartOptions = {
    scale: {
      startValue,
      endValue,
      ...defaultGaugeScale,
      ...customOptions?.scale,
    },
    rangeContainer: {
      ranges,
      width: 20,
      ...customOptions?.rangeContainer,
    },
    valueIndicator: {
      ...defaultValueIndicator,
      ...customOptions?.valueIndicator,
    },
    subvalueIndicator: {
      ...defaultSubvalueIndicator,
      ...customOptions?.subvalueIndicator,
    },
    geometry: {
      ...defaultGaugeGeometry,
      ...customOptions?.geometry,
    },
    animation: {
      ...defaultGaugeAnimation,
      ...customOptions?.animation,
    },
    title: {
      text: chartName || 'CHART',
      ...defaultGaugeTitle,
      ...customOptions?.title,
    },
    export: {
      enabled: false,
      ...customOptions?.export,
    },
    value: indicatorValue || 0,
  };

  return gaugeOptions;
}

/**
 * Validate gauge data before rendering
 */
export function validateGaugeData(
  chartDetails: any,
  chartDataList: any[]
): {
  isValid: boolean;
  indicatorValue: number;
  thresholds: AlarmRangeThresholds | null;
  error?: string;
} {
  if (!chartDetails) {
    return {
      isValid: false,
      indicatorValue: 0,
      thresholds: null,
      error: 'Chart details not provided',
    };
  }

  // Check for required threshold values
  if (
    chartDetails.alarmLow === null ||
    chartDetails.alarmLow === undefined ||
    chartDetails.alertLow === null ||
    chartDetails.alertLow === undefined ||
    chartDetails.alertHigh === null ||
    chartDetails.alertHigh === undefined ||
    chartDetails.alarmHigh === null ||
    chartDetails.alarmHigh === undefined
  ) {
    return {
      isValid: false,
      indicatorValue: 0,
      thresholds: null,
      error: 'Alarm range thresholds not configured',
    };
  }

  // Extract indicator value from data
  let indicatorValue = 0;
  if (chartDataList && chartDataList.length > 0) {
    const gaugeChartData = chartDataList[chartDataList.length - 1]; // Last scheduled run
    indicatorValue = gaugeChartData.xAxisField || 0;
  }

  const thresholds: AlarmRangeThresholds = {
    alarmLow: chartDetails.alarmLow,
    alertLow: chartDetails.alertLow,
    alertHigh: chartDetails.alertHigh,
    alarmHigh: chartDetails.alarmHigh,
  };

  return {
    isValid: true,
    indicatorValue,
    thresholds,
  };
}

/**
 * Export all configurations
 */
export default {
  defaultGaugeScale,
  defaultValueIndicator,
  defaultSubvalueIndicator,
  defaultGaugeGeometry,
  defaultGaugeAnimation,
  defaultGaugeTitle,
  alarmRangeColors,
  generateAlarmRanges,
  calculateScaleRange,
  createGaugeOptions,
  validateGaugeData,
};
