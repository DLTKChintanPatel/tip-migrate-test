/**
 * Chart Formatter Utilities
 *
 * Comprehensive formatting utilities for chart data including number formatting,
 * date formatting, and custom tooltip/axis label formatters.
 *
 * @version 1.0.0
 * @created 2025-01-28
 */

import moment from 'moment';
import { NUMBER_FORMATS, DATE_FORMATS } from '../config/chart-constants';

// ============================================================================
// NUMBER FORMATTING FUNCTIONS
// ============================================================================

/**
 * Format number as currency
 *
 * @param value - The numeric value to format
 * @param includeCents - Whether to include cents (default: true)
 * @param currencySymbol - Currency symbol to use (default: '$')
 * @returns Formatted currency string
 *
 * @example
 * formatCurrency(1234.56) // "$1,234.56"
 * formatCurrency(1234.56, false) // "$1,235"
 * formatCurrency(1234.56, true, '€') // "€1,234.56"
 */
export function formatCurrency(
    value: number | null | undefined,
    includeCents: boolean = true,
    currencySymbol: string = '$'
): string {
    if (value === null || value === undefined || isNaN(value)) {
        return '-';
    }

    const absValue = Math.abs(value);
    const formatted = includeCents
        ? absValue.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
        : Math.round(absValue).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    const result = `${currencySymbol}${formatted}`;
    return value < 0 ? `-${result}` : result;
}

/**
 * Format number as percentage
 *
 * @param value - The numeric value to format (0-1 for decimal, 0-100 for whole number)
 * @param decimals - Number of decimal places (default: 2)
 * @param isDecimal - Whether value is in decimal format (0.5 = 50%) (default: false)
 * @returns Formatted percentage string
 *
 * @example
 * formatPercent(75.5) // "75.50%"
 * formatPercent(0.755, 2, true) // "75.50%"
 * formatPercent(75.555, 1) // "75.6%"
 */
export function formatPercent(
    value: number | null | undefined,
    decimals: number = 2,
    isDecimal: boolean = false
): string {
    if (value === null || value === undefined || isNaN(value)) {
        return '-';
    }

    const percentValue = isDecimal ? value * 100 : value;
    return `${percentValue.toFixed(decimals)}%`;
}

/**
 * Format large numbers with abbreviations (K, M, B, T)
 *
 * @param value - The numeric value to format
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted abbreviated number string
 *
 * @example
 * formatLargeNumber(1500) // "1.5K"
 * formatLargeNumber(1500000) // "1.5M"
 * formatLargeNumber(1500000000) // "1.5B"
 * formatLargeNumber(1500000000000) // "1.5T"
 */
export function formatLargeNumber(
    value: number | null | undefined,
    decimals: number = 1
): string {
    if (value === null || value === undefined || isNaN(value)) {
        return '-';
    }

    const absValue = Math.abs(value);
    const sign = value < 0 ? '-' : '';

    if (absValue >= 1000000000000) {
        return `${sign}${(absValue / 1000000000000).toFixed(decimals)}T`;
    }
    if (absValue >= 1000000000) {
        return `${sign}${(absValue / 1000000000).toFixed(decimals)}B`;
    }
    if (absValue >= 1000000) {
        return `${sign}${(absValue / 1000000).toFixed(decimals)}M`;
    }
    if (absValue >= 1000) {
        return `${sign}${(absValue / 1000).toFixed(decimals)}K`;
    }

    return `${sign}${absValue.toFixed(decimals)}`;
}

/**
 * Format number with thousands separator
 *
 * @param value - The numeric value to format
 * @param decimals - Number of decimal places (default: 0)
 * @returns Formatted number string with commas
 *
 * @example
 * formatNumber(1234567) // "1,234,567"
 * formatNumber(1234.5678, 2) // "1,234.57"
 */
export function formatNumber(
    value: number | null | undefined,
    decimals: number = 0
): string {
    if (value === null || value === undefined || isNaN(value)) {
        return '-';
    }

    return value.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Format number with custom decimal places (auto-adjusts for small numbers)
 *
 * @param value - The numeric value to format
 * @param minDecimals - Minimum decimal places (default: 0)
 * @param maxDecimals - Maximum decimal places (default: 4)
 * @returns Formatted number string
 *
 * @example
 * formatDecimal(1234.5) // "1,234.5"
 * formatDecimal(0.0001234, 0, 6) // "0.000123"
 */
export function formatDecimal(
    value: number | null | undefined,
    minDecimals: number = 0,
    maxDecimals: number = 4
): string {
    if (value === null || value === undefined || isNaN(value)) {
        return '-';
    }

    const absValue = Math.abs(value);
    let decimals = minDecimals;

    // Auto-adjust decimals for small numbers
    if (absValue > 0 && absValue < 0.01) {
        decimals = maxDecimals;
    } else if (absValue < 1) {
        decimals = Math.max(minDecimals, 2);
    }

    return formatNumber(value, decimals);
}

/**
 * Format number as ordinal (1st, 2nd, 3rd, etc.)
 *
 * @param value - The numeric value to format
 * @returns Ordinal number string
 *
 * @example
 * formatOrdinal(1) // "1st"
 * formatOrdinal(22) // "22nd"
 * formatOrdinal(103) // "103rd"
 */
export function formatOrdinal(value: number | null | undefined): string {
    if (value === null || value === undefined || isNaN(value)) {
        return '-';
    }

    const num = Math.floor(value);
    const suffixes = ['th', 'st', 'nd', 'rd'];
    const v = num % 100;

    return num + (suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]);
}

// ============================================================================
// DATE FORMATTING FUNCTIONS
// ============================================================================

/**
 * Format date for chart axis labels
 *
 * @param date - The date to format
 * @param format - Date format pattern (default: 'MM/DD/YYYY')
 * @returns Formatted date string
 *
 * @example
 * formatChartDate(new Date('2025-01-28')) // "01/28/2025"
 * formatChartDate(new Date('2025-01-28'), 'MMM DD') // "Jan 28"
 */
export function formatChartDate(
    date: Date | string | null | undefined,
    format: string = DATE_FORMATS.SHORT_DATE
): string {
    if (!date) {
        return '-';
    }

    try {
        return moment(date).format(format);
    } catch (error) {
        console.error('Error formatting date:', error);
        return '-';
    }
}

/**
 * Format date for tooltip display (includes time if same day)
 *
 * @param date - The date to format
 * @param includeTime - Whether to include time (default: false)
 * @returns Formatted date string for tooltip
 *
 * @example
 * formatTooltipDate(new Date()) // "January 28, 2025"
 * formatTooltipDate(new Date(), true) // "January 28, 2025 14:30"
 */
export function formatTooltipDate(
    date: Date | string | null | undefined,
    includeTime: boolean = false
): string {
    if (!date) {
        return '-';
    }

    try {
        const momentDate = moment(date);
        const format = includeTime ? DATE_FORMATS.LONG_DATETIME : DATE_FORMATS.LONG_DATE;
        return momentDate.format(format);
    } catch (error) {
        console.error('Error formatting tooltip date:', error);
        return '-';
    }
}

/**
 * Format date range for display
 *
 * @param startDate - Start date
 * @param endDate - End date
 * @param format - Date format pattern (default: 'MMM DD, YYYY')
 * @returns Formatted date range string
 *
 * @example
 * formatDateRange(new Date('2025-01-01'), new Date('2025-01-31')) // "Jan 01, 2025 - Jan 31, 2025"
 */
export function formatDateRange(
    startDate: Date | string | null | undefined,
    endDate: Date | string | null | undefined,
    format: string = 'MMM DD, YYYY'
): string {
    if (!startDate || !endDate) {
        return '-';
    }

    try {
        const start = moment(startDate).format(format);
        const end = moment(endDate).format(format);
        return `${start} - ${end}`;
    } catch (error) {
        console.error('Error formatting date range:', error);
        return '-';
    }
}

/**
 * Format relative time (e.g., "2 hours ago", "in 3 days")
 *
 * @param date - The date to format
 * @returns Relative time string
 *
 * @example
 * formatRelativeTime(new Date(Date.now() - 3600000)) // "an hour ago"
 * formatRelativeTime(new Date(Date.now() + 86400000)) // "in a day"
 */
export function formatRelativeTime(date: Date | string | null | undefined): string {
    if (!date) {
        return '-';
    }

    try {
        return moment(date).fromNow();
    } catch (error) {
        console.error('Error formatting relative time:', error);
        return '-';
    }
}

/**
 * Smart date formatter based on data density
 * Automatically adjusts format based on date range in data
 *
 * @param date - The date to format
 * @param dateRange - Total date range in milliseconds
 * @returns Appropriately formatted date string
 *
 * @example
 * // For hourly data
 * formatSmartDate(date, 86400000) // "2:30 PM"
 * // For daily data
 * formatSmartDate(date, 2592000000) // "Jan 28"
 * // For monthly data
 * formatSmartDate(date, 31536000000) // "Jan 2025"
 */
export function formatSmartDate(
    date: Date | string | null | undefined,
    dateRange: number
): string {
    if (!date) {
        return '-';
    }

    try {
        const momentDate = moment(date);
        const oneDay = 86400000;
        const oneWeek = oneDay * 7;
        const oneMonth = oneDay * 30;
        const oneYear = oneDay * 365;

        if (dateRange <= oneDay) {
            // Hourly data - show time
            return momentDate.format('h:mm A');
        } else if (dateRange <= oneWeek) {
            // Daily data within a week - show day and time
            return momentDate.format('ddd h A');
        } else if (dateRange <= oneMonth) {
            // Daily data - show month and day
            return momentDate.format('MMM DD');
        } else if (dateRange <= oneYear) {
            // Weekly/Monthly data - show month and year
            return momentDate.format('MMM YYYY');
        } else {
            // Yearly data - show year only
            return momentDate.format('YYYY');
        }
    } catch (error) {
        console.error('Error formatting smart date:', error);
        return '-';
    }
}

// ============================================================================
// CUSTOM TOOLTIP FORMATTERS
// ============================================================================

/**
 * Create a custom tooltip formatter function
 *
 * @param options - Formatter options
 * @returns Tooltip formatter function
 *
 * @example
 * const formatter = createTooltipFormatter({
 *   valueFormat: 'currency',
 *   includeSeriesName: true
 * });
 */
export function createTooltipFormatter(options: {
    valueFormat?: 'number' | 'currency' | 'percent' | 'abbreviated';
    valueDecimals?: number;
    dateFormat?: string;
    includeSeriesName?: boolean;
    customTemplate?: (pointInfo: any) => string;
}): (pointInfo: any) => any {
    const {
        valueFormat = 'number',
        valueDecimals = 2,
        dateFormat = DATE_FORMATS.SHORT_DATE,
        includeSeriesName = true,
        customTemplate,
    } = options;

    return (pointInfo: any): any => {
        // Allow custom template override
        if (customTemplate) {
            return {
                text: customTemplate(pointInfo),
            };
        }

        const { seriesName, argument, value } = pointInfo;

        // Format the value based on type
        let formattedValue: string;
        switch (valueFormat) {
            case 'currency':
                formattedValue = formatCurrency(value, valueDecimals > 0);
                break;
            case 'percent':
                formattedValue = formatPercent(value, valueDecimals);
                break;
            case 'abbreviated':
                formattedValue = formatLargeNumber(value, valueDecimals);
                break;
            default:
                formattedValue = formatNumber(value, valueDecimals);
        }

        // Format the argument (usually date or category)
        const formattedArgument =
            argument instanceof Date
                ? formatChartDate(argument, dateFormat)
                : String(argument);

        // Build tooltip text
        const parts: string[] = [];
        if (includeSeriesName && seriesName) {
            parts.push(`<b>${seriesName}</b>`);
        }
        parts.push(formattedArgument);
        parts.push(formattedValue);

        return {
            text: parts.join('<br/>'),
        };
    };
}

/**
 * Create tooltip formatter for multi-series charts
 *
 * @param valueFormat - Format type for values
 * @param valueDecimals - Number of decimal places
 * @returns Tooltip formatter function for shared tooltips
 *
 * @example
 * const formatter = createMultiSeriesTooltipFormatter('currency', 2);
 */
export function createMultiSeriesTooltipFormatter(
    valueFormat: 'number' | 'currency' | 'percent' | 'abbreviated' = 'number',
    valueDecimals: number = 2
): (pointInfo: any) => any {
    return (pointInfo: any): any => {
        const { points, argument } = pointInfo;

        if (!points || points.length === 0) {
            return { text: '-' };
        }

        // Format argument (category or date)
        const formattedArgument =
            argument instanceof Date
                ? formatChartDate(argument, DATE_FORMATS.SHORT_DATE)
                : String(argument);

        // Build HTML for all series
        const seriesLines = points.map((point: any) => {
            let formattedValue: string;
            switch (valueFormat) {
                case 'currency':
                    formattedValue = formatCurrency(point.value, valueDecimals > 0);
                    break;
                case 'percent':
                    formattedValue = formatPercent(point.value, valueDecimals);
                    break;
                case 'abbreviated':
                    formattedValue = formatLargeNumber(point.value, valueDecimals);
                    break;
                default:
                    formattedValue = formatNumber(point.value, valueDecimals);
            }

            return `<span style="color: ${point.color};">●</span> ${point.seriesName}: <b>${formattedValue}</b>`;
        });

        return {
            html: `<div><b>${formattedArgument}</b><br/>${seriesLines.join('<br/>')}</div>`,
        };
    };
}

/**
 * Create gauge tooltip formatter
 *
 * @param options - Formatter options for gauge
 * @returns Gauge tooltip formatter function
 */
export function createGaugeTooltipFormatter(options: {
    valueFormat?: 'number' | 'percent';
    valueDecimals?: number;
    label?: string;
}): (valueInfo: any) => any {
    const { valueFormat = 'number', valueDecimals = 1, label = 'Value' } = options;

    return (valueInfo: any): any => {
        const { value } = valueInfo;

        let formattedValue: string;
        if (valueFormat === 'percent') {
            formattedValue = formatPercent(value, valueDecimals);
        } else {
            formattedValue = formatNumber(value, valueDecimals);
        }

        return {
            text: `<b>${label}</b><br/>${formattedValue}`,
        };
    };
}

// ============================================================================
// AXIS LABEL FORMATTERS
// ============================================================================

/**
 * Create axis label formatter function
 *
 * @param options - Formatter options for axis labels
 * @returns Axis label formatter function
 *
 * @example
 * const formatter = createAxisLabelFormatter({
 *   format: 'abbreviated',
 *   decimals: 1
 * });
 */
export function createAxisLabelFormatter(options: {
    format?: 'number' | 'currency' | 'percent' | 'abbreviated' | 'date';
    decimals?: number;
    dateFormat?: string;
    prefix?: string;
    suffix?: string;
    maxLength?: number;
}): (value: any) => string {
    const {
        format = 'number',
        decimals = 0,
        dateFormat = DATE_FORMATS.SHORT_DATE,
        prefix = '',
        suffix = '',
        maxLength,
    } = options;

    return (value: any): string => {
        let formatted: string;

        // Handle null/undefined
        if (value === null || value === undefined) {
            return '-';
        }

        // Format based on type
        switch (format) {
            case 'currency':
                formatted = formatCurrency(value, decimals > 0);
                break;
            case 'percent':
                formatted = formatPercent(value, decimals);
                break;
            case 'abbreviated':
                formatted = formatLargeNumber(value, decimals);
                break;
            case 'date':
                formatted = formatChartDate(value, dateFormat);
                break;
            default:
                formatted = formatNumber(value, decimals);
        }

        // Add prefix/suffix
        formatted = `${prefix}${formatted}${suffix}`;

        // Truncate if needed
        if (maxLength && formatted.length > maxLength) {
            formatted = formatted.substring(0, maxLength - 1) + '…';
        }

        return formatted;
    };
}

/**
 * Create smart axis label formatter that adjusts based on value range
 *
 * @param valueRange - The range of values (max - min)
 * @returns Smart axis label formatter function
 */
export function createSmartAxisLabelFormatter(valueRange: number): (value: any) => string {
    return (value: any): string => {
        if (value === null || value === undefined || isNaN(value)) {
            return '-';
        }

        // For large ranges, use abbreviated format
        if (valueRange >= 1000000) {
            return formatLargeNumber(value, 1);
        }

        // For medium ranges, use thousands separator
        if (valueRange >= 1000) {
            return formatNumber(value, 0);
        }

        // For small ranges, show decimals
        if (valueRange < 1) {
            return formatDecimal(value, 2, 4);
        }

        return formatNumber(value, 0);
    };
}

/**
 * Truncate long category labels
 *
 * @param maxLength - Maximum label length
 * @param addEllipsis - Whether to add ellipsis (default: true)
 * @returns Label truncation formatter function
 */
export function createTruncateLabelFormatter(
    maxLength: number,
    addEllipsis: boolean = true
): (value: any) => string {
    return (value: any): string => {
        if (value === null || value === undefined) {
            return '-';
        }

        const str = String(value);
        if (str.length <= maxLength) {
            return str;
        }

        return addEllipsis
            ? str.substring(0, maxLength - 1) + '…'
            : str.substring(0, maxLength);
    };
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Determine appropriate number format based on value range
 *
 * @param values - Array of numeric values
 * @returns Recommended format type
 */
export function determineNumberFormat(
    values: (number | null | undefined)[]
): 'number' | 'abbreviated' {
    const validValues = values.filter(
        (v): v is number => v !== null && v !== undefined && !isNaN(v)
    );

    if (validValues.length === 0) {
        return 'number';
    }

    const maxValue = Math.max(...validValues.map(Math.abs));

    // Use abbreviated format for large numbers
    return maxValue >= 10000 ? 'abbreviated' : 'number';
}

/**
 * Determine appropriate decimal places based on value range
 *
 * @param values - Array of numeric values
 * @returns Recommended decimal places
 */
export function determineDecimalPlaces(values: (number | null | undefined)[]): number {
    const validValues = values.filter(
        (v): v is number => v !== null && v !== undefined && !isNaN(v)
    );

    if (validValues.length === 0) {
        return 0;
    }

    const maxValue = Math.max(...validValues.map(Math.abs));
    const minValue = Math.min(...validValues.map((v) => Math.abs(v)).filter((v) => v > 0));

    // For very small numbers, use more decimals
    if (minValue < 0.01) {
        return 4;
    }

    // For small numbers, use 2 decimals
    if (maxValue < 10) {
        return 2;
    }

    // For medium numbers, use 1 decimal
    if (maxValue < 1000) {
        return 1;
    }

    // For large numbers, no decimals
    return 0;
}

/**
 * Export all formatter utilities
 */
export default {
    formatCurrency,
    formatPercent,
    formatLargeNumber,
    formatNumber,
    formatDecimal,
    formatOrdinal,
    formatChartDate,
    formatTooltipDate,
    formatDateRange,
    formatRelativeTime,
    formatSmartDate,
    createTooltipFormatter,
    createMultiSeriesTooltipFormatter,
    createGaugeTooltipFormatter,
    createAxisLabelFormatter,
    createSmartAxisLabelFormatter,
    createTruncateLabelFormatter,
    determineNumberFormat,
    determineDecimalPlaces,
};
