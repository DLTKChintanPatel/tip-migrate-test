/**
 * Chart Data Transformer Utilities
 *
 * Utilities for transforming backend data into chart-ready formats.
 * Includes data validation, sanitization, and mapping functions.
 *
 * @version 1.0.0
 * @created 2025-01-28
 */

import moment from 'moment';
import { ChartType, AggregationMethod } from '../config/chart-constants';
import { IChartDataPoint, IChartSeriesData } from '../models/chart-options.interface';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/**
 * Generic backend data structure
 */
export interface IBackendDataItem {
    [key: string]: any;
}

/**
 * Data transformation options
 */
export interface ITransformOptions {
    /** Field name for argument (x-axis) */
    argumentField?: string;
    /** Field name for value (y-axis) */
    valueField?: string;
    /** Field name for series grouping */
    seriesField?: string;
    /** Field name for additional data */
    tagField?: string;
    /** Sort by argument */
    sortByArgument?: boolean;
    /** Sort order */
    sortOrder?: 'asc' | 'desc';
    /** Limit number of items */
    limit?: number;
    /** Filter function */
    filter?: (item: IBackendDataItem) => boolean;
}

/**
 * Aggregation options
 */
export interface IAggregationOptions {
    /** Field to group by */
    groupByField: string;
    /** Field to aggregate */
    valueField: string;
    /** Aggregation method */
    method: AggregationMethod;
    /** Custom aggregation function */
    customAggregation?: (values: number[]) => number;
}

// ============================================================================
// DATA TRANSFORMATION FUNCTIONS
// ============================================================================

/**
 * Transform backend data array to chart data points
 *
 * @param data - Backend data array
 * @param options - Transformation options
 * @returns Array of chart data points
 *
 * @example
 * const chartData = transformToChartData(backendData, {
 *   argumentField: 'date',
 *   valueField: 'count'
 * });
 */
export function transformToChartData(
    data: IBackendDataItem[],
    options: ITransformOptions = {}
): IChartDataPoint[] {
    const {
        argumentField = 'argument',
        valueField = 'value',
        seriesField,
        tagField,
        sortByArgument = false,
        sortOrder = 'asc',
        limit,
        filter,
    } = options;

    // Validate input
    if (!Array.isArray(data) || data.length === 0) {
        return [];
    }

    // Apply filter if provided
    let filteredData = filter ? data.filter(filter) : data;

    // Transform to chart data points
    let chartData: IChartDataPoint[] = filteredData
        .map((item) => {
            const arg = item[argumentField];
            const val = parseFloat(item[valueField]);

            // Skip invalid data points
            if (arg === null || arg === undefined || isNaN(val)) {
                return null;
            }

            const dataPoint: IChartDataPoint = {
                arg,
                val,
            };

            // Add series if specified
            if (seriesField && item[seriesField] !== undefined) {
                dataPoint.series = item[seriesField];
            }

            // Add tag data if specified
            if (tagField && item[tagField] !== undefined) {
                dataPoint.tag = item[tagField];
            }

            return dataPoint;
        })
        .filter((item): item is IChartDataPoint => item !== null);

    // Sort if requested
    if (sortByArgument) {
        chartData = sortChartData(chartData, sortOrder);
    }

    // Limit if requested
    if (limit && limit > 0) {
        chartData = chartData.slice(0, limit);
    }

    return chartData;
}

/**
 * Transform backend data to multi-series chart data
 *
 * @param data - Backend data array
 * @param options - Transformation options
 * @returns Array of series data
 *
 * @example
 * const seriesData = transformToMultiSeriesData(backendData, {
 *   argumentField: 'month',
 *   valueField: 'sales',
 *   seriesField: 'region'
 * });
 */
export function transformToMultiSeriesData(
    data: IBackendDataItem[],
    options: ITransformOptions
): IChartSeriesData[] {
    const { seriesField } = options;

    if (!seriesField) {
        throw new Error('seriesField is required for multi-series transformation');
    }

    // Group data by series
    const groupedData = groupBy(data, seriesField);

    // Transform each group
    return Object.entries(groupedData).map(([seriesName, seriesItems]) => ({
        name: seriesName,
        data: transformToChartData(seriesItems, {
            ...options,
            seriesField: undefined, // Don't include series field in individual points
        }),
    }));
}

/**
 * Transform dashboard summary data (typical backend response format)
 *
 * @param summaryData - Dashboard summary DTO
 * @param labelField - Field to use as label/argument
 * @param valueField - Field to use as value
 * @returns Chart-ready data array
 *
 * @example
 * const chartData = transformDashboardSummary(
 *   dashboardSummaryDTO,
 *   'supplierName',
 *   'orderCount'
 * );
 */
export function transformDashboardSummary(
    summaryData: any[],
    labelField: string,
    valueField: string
): any[] {
    if (!Array.isArray(summaryData) || summaryData.length === 0) {
        return [];
    }

    return summaryData
        .map((item) => ({
            argument: item[labelField] || 'Unknown',
            value: parseFloat(item[valueField]) || 0,
            originalData: item,
        }))
        .filter((item) => !isNaN(item.value));
}

/**
 * Transform time series data with date parsing
 *
 * @param data - Backend data with date strings
 * @param dateField - Field containing date
 * @param valueField - Field containing value
 * @param dateFormat - Input date format (for parsing)
 * @returns Chart-ready time series data
 *
 * @example
 * const timeSeriesData = transformTimeSeriesData(
 *   backendData,
 *   'timestamp',
 *   'count',
 *   'YYYY-MM-DD'
 * );
 */
export function transformTimeSeriesData(
    data: IBackendDataItem[],
    dateField: string,
    valueField: string,
    dateFormat?: string
): IChartDataPoint[] {
    if (!Array.isArray(data) || data.length === 0) {
        return [];
    }

    return data
        .map((item) => {
            const dateStr = item[dateField];
            const value = parseFloat(item[valueField]);

            if (!dateStr || isNaN(value)) {
                return null;
            }

            // Parse date
            const date = dateFormat
                ? moment(dateStr, dateFormat).toDate()
                : moment(dateStr).toDate();

            if (!moment(date).isValid()) {
                return null;
            }

            return {
                arg: date,
                val: value,
                tag: item,
            } as IChartDataPoint;
        })
        .filter((item): item is IChartDataPoint => item !== null)
        .sort((a, b) => {
            const dateA = a.arg instanceof Date ? a.arg.getTime() : 0;
            const dateB = b.arg instanceof Date ? b.arg.getTime() : 0;
            return dateA - dateB;
        });
}

/**
 * Transform gauge data from backend response
 *
 * @param currentValue - Current gauge value
 * @param targetValue - Target/max gauge value
 * @param minValue - Minimum gauge value (default: 0)
 * @returns Gauge configuration object
 *
 * @example
 * const gaugeData = transformGaugeData(75, 100, 0);
 * // Returns: { value: 75, startValue: 0, endValue: 100 }
 */
export function transformGaugeData(
    currentValue: number | null | undefined,
    targetValue: number = 100,
    minValue: number = 0
): { value: number; startValue: number; endValue: number } {
    const value = sanitizeNumber(currentValue, 0);
    const start = sanitizeNumber(minValue, 0);
    const end = sanitizeNumber(targetValue, 100);

    return {
        value: Math.max(start, Math.min(end, value)),
        startValue: start,
        endValue: end,
    };
}

// ============================================================================
// DATA AGGREGATION FUNCTIONS
// ============================================================================

/**
 * Aggregate data by grouping field
 *
 * @param data - Input data array
 * @param options - Aggregation options
 * @returns Aggregated data array
 *
 * @example
 * const aggregated = aggregateData(data, {
 *   groupByField: 'category',
 *   valueField: 'amount',
 *   method: AggregationMethod.SUM
 * });
 */
export function aggregateData(
    data: IBackendDataItem[],
    options: IAggregationOptions
): IBackendDataItem[] {
    const { groupByField, valueField, method, customAggregation } = options;

    // Group data
    const grouped = groupBy(data, groupByField);

    // Aggregate each group
    return Object.entries(grouped).map(([key, items]) => {
        const values = items
            .map((item) => parseFloat(item[valueField]))
            .filter((v) => !isNaN(v));

        let aggregatedValue: number;

        if (customAggregation) {
            aggregatedValue = customAggregation(values);
        } else {
            aggregatedValue = applyAggregation(values, method);
        }

        return {
            [groupByField]: key,
            [valueField]: aggregatedValue,
            count: items.length,
        };
    });
}

/**
 * Apply aggregation method to array of numbers
 *
 * @param values - Array of numeric values
 * @param method - Aggregation method
 * @returns Aggregated value
 */
function applyAggregation(values: number[], method: AggregationMethod): number {
    if (values.length === 0) {
        return 0;
    }

    switch (method) {
        case AggregationMethod.SUM:
            return values.reduce((sum, val) => sum + val, 0);

        case AggregationMethod.AVERAGE:
            return values.reduce((sum, val) => sum + val, 0) / values.length;

        case AggregationMethod.COUNT:
            return values.length;

        case AggregationMethod.MIN:
            return Math.min(...values);

        case AggregationMethod.MAX:
            return Math.max(...values);

        case AggregationMethod.MEDIAN:
            const sorted = [...values].sort((a, b) => a - b);
            const mid = Math.floor(sorted.length / 2);
            return sorted.length % 2 === 0
                ? (sorted[mid - 1] + sorted[mid]) / 2
                : sorted[mid];

        case AggregationMethod.FIRST:
            return values[0];

        case AggregationMethod.LAST:
            return values[values.length - 1];

        default:
            return 0;
    }
}

// ============================================================================
// DATA VALIDATION AND SANITIZATION
// ============================================================================

/**
 * Validate chart data array
 *
 * @param data - Data to validate
 * @returns Validation result with errors
 *
 * @example
 * const validation = validateChartData(data);
 * if (!validation.isValid) {
 *   console.error('Validation errors:', validation.errors);
 * }
 */
export function validateChartData(data: any[]): {
    isValid: boolean;
    errors: string[];
} {
    const errors: string[] = [];

    // Check if data is array
    if (!Array.isArray(data)) {
        errors.push('Data must be an array');
        return { isValid: false, errors };
    }

    // Check if data is empty
    if (data.length === 0) {
        errors.push('Data array is empty');
        return { isValid: false, errors };
    }

    // Check for required fields in first item
    const firstItem = data[0];
    if (!firstItem || typeof firstItem !== 'object') {
        errors.push('Data items must be objects');
        return { isValid: false, errors };
    }

    // Check for null/undefined values
    const hasInvalidValues = data.some(
        (item) =>
            item === null ||
            item === undefined ||
            typeof item !== 'object'
    );

    if (hasInvalidValues) {
        errors.push('Data contains null or invalid items');
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
}

/**
 * Sanitize number value (handle null, undefined, NaN)
 *
 * @param value - Value to sanitize
 * @param defaultValue - Default value if invalid (default: 0)
 * @returns Sanitized number
 *
 * @example
 * const clean = sanitizeNumber(null, 0); // Returns 0
 * const clean2 = sanitizeNumber("123.45", 0); // Returns 123.45
 */
export function sanitizeNumber(
    value: any,
    defaultValue: number = 0
): number {
    if (value === null || value === undefined) {
        return defaultValue;
    }

    const num = typeof value === 'number' ? value : parseFloat(value);

    return isNaN(num) ? defaultValue : num;
}

/**
 * Sanitize date value
 *
 * @param value - Value to sanitize
 * @param defaultValue - Default date if invalid
 * @returns Sanitized date
 */
export function sanitizeDate(
    value: any,
    defaultValue?: Date
): Date | undefined {
    if (!value) {
        return defaultValue;
    }

    const date = moment(value);
    return date.isValid() ? date.toDate() : defaultValue;
}

/**
 * Remove null and undefined values from data array
 *
 * @param data - Data array to clean
 * @returns Cleaned data array
 */
export function removeNullValues<T>(data: (T | null | undefined)[]): T[] {
    return data.filter((item): item is T => item !== null && item !== undefined);
}

/**
 * Fill missing values in time series data
 *
 * @param data - Time series data with potential gaps
 * @param fillValue - Value to use for missing data (default: 0)
 * @returns Data with filled gaps
 */
export function fillMissingTimeSeriesData(
    data: IChartDataPoint[],
    fillValue: number = 0
): IChartDataPoint[] {
    if (data.length <= 1) {
        return data;
    }

    // Sort by date
    const sorted = [...data].sort((a, b) => {
        const dateA = a.arg instanceof Date ? a.arg.getTime() : 0;
        const dateB = b.arg instanceof Date ? b.arg.getTime() : 0;
        return dateA - dateB;
    });

    const result: IChartDataPoint[] = [sorted[0]];

    for (let i = 1; i < sorted.length; i++) {
        const prev = sorted[i - 1];
        const curr = sorted[i];

        if (!(prev.arg instanceof Date) || !(curr.arg instanceof Date)) {
            result.push(curr);
            continue;
        }

        const prevTime = prev.arg.getTime();
        const currTime = curr.arg.getTime();
        const diff = currTime - prevTime;

        // If gap is more than expected interval, fill it
        // Assuming daily data, gap threshold is 2 days
        const gapThreshold = 2 * 24 * 60 * 60 * 1000;

        if (diff > gapThreshold) {
            // Fill gaps with default value
            const interval = 24 * 60 * 60 * 1000; // 1 day
            let fillTime = prevTime + interval;

            while (fillTime < currTime) {
                result.push({
                    arg: new Date(fillTime),
                    val: fillValue,
                });
                fillTime += interval;
            }
        }

        result.push(curr);
    }

    return result;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Group array by field value
 *
 * @param data - Data array to group
 * @param field - Field to group by
 * @returns Grouped data object
 */
function groupBy(
    data: IBackendDataItem[],
    field: string
): { [key: string]: IBackendDataItem[] } {
    return data.reduce((groups, item) => {
        const key = String(item[field] || 'Unknown');
        if (!groups[key]) {
            groups[key] = [];
        }
        groups[key].push(item);
        return groups;
    }, {} as { [key: string]: IBackendDataItem[] });
}

/**
 * Sort chart data by argument
 *
 * @param data - Chart data to sort
 * @param order - Sort order ('asc' or 'desc')
 * @returns Sorted chart data
 */
export function sortChartData(
    data: IChartDataPoint[],
    order: 'asc' | 'desc' = 'asc'
): IChartDataPoint[] {
    return [...data].sort((a, b) => {
        let aVal: number;
        let bVal: number;

        // Handle different argument types
        if (a.arg instanceof Date && b.arg instanceof Date) {
            aVal = a.arg.getTime();
            bVal = b.arg.getTime();
        } else if (typeof a.arg === 'number' && typeof b.arg === 'number') {
            aVal = a.arg;
            bVal = b.arg;
        } else {
            // String comparison
            return order === 'asc'
                ? String(a.arg).localeCompare(String(b.arg))
                : String(b.arg).localeCompare(String(a.arg));
        }

        return order === 'asc' ? aVal - bVal : bVal - aVal;
    });
}

/**
 * Calculate data statistics
 *
 * @param data - Chart data array
 * @returns Statistics object
 *
 * @example
 * const stats = calculateDataStatistics(chartData);
 * console.log(stats.mean, stats.min, stats.max);
 */
export function calculateDataStatistics(data: IChartDataPoint[]): {
    count: number;
    sum: number;
    mean: number;
    min: number;
    max: number;
    median: number;
} {
    if (data.length === 0) {
        return { count: 0, sum: 0, mean: 0, min: 0, max: 0, median: 0 };
    }

    const values = data.map((d) => d.val);
    const sum = values.reduce((acc, val) => acc + val, 0);
    const mean = sum / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);

    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median =
        sorted.length % 2 === 0
            ? (sorted[mid - 1] + sorted[mid]) / 2
            : sorted[mid];

    return {
        count: data.length,
        sum,
        mean,
        min,
        max,
        median,
    };
}

/**
 * Limit data to top N items by value
 *
 * @param data - Chart data array
 * @param limit - Number of top items to keep
 * @param includeOthers - Whether to aggregate remaining items as "Others" (default: false)
 * @returns Limited data array
 *
 * @example
 * const topSuppliers = limitToTopN(allSuppliers, 10, true);
 */
export function limitToTopN(
    data: IChartDataPoint[],
    limit: number,
    includeOthers: boolean = false
): IChartDataPoint[] {
    if (data.length <= limit) {
        return data;
    }

    // Sort by value descending
    const sorted = [...data].sort((a, b) => b.val - a.val);

    // Take top N
    const topItems = sorted.slice(0, limit);

    // Aggregate remaining as "Others"
    if (includeOthers) {
        const remaining = sorted.slice(limit);
        const othersSum = remaining.reduce((sum, item) => sum + item.val, 0);

        if (othersSum > 0) {
            topItems.push({
                arg: 'Others',
                val: othersSum,
            });
        }
    }

    return topItems;
}

/**
 * Pivot data from rows to columns (for stacked charts)
 *
 * @param data - Backend data array
 * @param rowField - Field to use as row identifier
 * @param columnField - Field to pivot into columns
 * @param valueField - Field containing values
 * @returns Pivoted data array
 *
 * @example
 * // Input: [{ month: 'Jan', region: 'North', sales: 100 }, ...]
 * // Output: [{ month: 'Jan', North: 100, South: 150, ... }, ...]
 * const pivoted = pivotData(data, 'month', 'region', 'sales');
 */
export function pivotData(
    data: IBackendDataItem[],
    rowField: string,
    columnField: string,
    valueField: string
): IBackendDataItem[] {
    const pivoted = new Map<string, any>();

    data.forEach((item) => {
        const rowKey = String(item[rowField]);
        const colKey = String(item[columnField]);
        const value = sanitizeNumber(item[valueField], 0);

        if (!pivoted.has(rowKey)) {
            pivoted.set(rowKey, { [rowField]: rowKey });
        }

        const row = pivoted.get(rowKey)!;
        row[colKey] = value;
    });

    return Array.from(pivoted.values());
}

/**
 * Export all transformation utilities
 */
export default {
    transformToChartData,
    transformToMultiSeriesData,
    transformDashboardSummary,
    transformTimeSeriesData,
    transformGaugeData,
    aggregateData,
    validateChartData,
    sanitizeNumber,
    sanitizeDate,
    removeNullValues,
    fillMissingTimeSeriesData,
    sortChartData,
    calculateDataStatistics,
    limitToTopN,
    pivotData,
};
