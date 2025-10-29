# Dashboard API Documentation

## Table of Contents
- [Overview](#overview)
- [Dashboard Service API](#dashboard-service-api)
- [Chart Configuration API](#chart-configuration-api)
- [Data Models and Interfaces](#data-models-and-interfaces)
- [Utility Functions API](#utility-functions-api)
- [Backend Endpoints](#backend-endpoints)
- [Authentication and Authorization](#authentication-and-authorization)
- [Error Handling](#error-handling)
- [Rate Limiting](#rate-limiting)

## Overview

This document provides comprehensive API documentation for the Dashboard component system, including service methods, data models, configuration interfaces, and backend endpoints.

### API Versioning

- **Current Version**: v2.0
- **Base Path**: `/api/dashboard`
- **Content-Type**: `application/json`
- **Authentication**: Required for all endpoints

## Dashboard Service API

### DashboardService

Main service for dashboard operations and data retrieval.

**Import**:
```typescript
import { DashboardService } from './dashboard.service';
```

**Injection**:
```typescript
constructor(private dashboardService: DashboardService) {}
```

---

#### `getSupplierDashboard(params: SupplierDashboardRequestDTO): Observable<any>`

Retrieves supplier dashboard data including supplier metrics, issues, and trends.

**Parameters:**
- `params` (SupplierDashboardRequestDTO): Request parameters
  - `businessUnit`: string - Business unit identifier
  - `supplierId?`: string - Optional supplier filter
  - `dateRange?`: DateRange - Optional date range filter

**Returns:**
- `Observable<any>` - Observable containing supplier dashboard data

**Example:**
```typescript
const params: SupplierDashboardRequestDTO = {
  businessUnit: 'BU001',
  supplierId: 'SUP123',
  dateRange: {
    startDate: new Date('2025-01-01'),
    endDate: new Date('2025-01-31')
  }
};

this.dashboardService.getSupplierDashboard(params).subscribe(
  data => console.log('Supplier data:', data),
  error => console.error('Error:', error)
);
```

**Response Format:**
```json
{
  "supplierMetrics": {
    "totalSuppliers": 150,
    "activeSuppliers": 145,
    "issueCount": 23
  },
  "topIssues": [
    {
      "supplierId": "SUP123",
      "supplierName": "Acme Corp",
      "issueCount": 5,
      "status": "active"
    }
  ]
}
```

---

#### `getData(params: SFSWorkListQueryRequestDTO): Observable<any>`

Retrieves work list data for dashboard display.

**Parameters:**
- `params` (SFSWorkListQueryRequestDTO): Query parameters
  - `businessUnit`: string
  - `userId?`: string
  - `status?`: string[]
  - `dateFilter?`: DateRange

**Returns:**
- `Observable<any>` - Work list data

**Example:**
```typescript
const params: SFSWorkListQueryRequestDTO = {
  businessUnit: 'BU001',
  userId: 'user123',
  status: ['open', 'in-progress']
};

this.dashboardService.getData(params).subscribe(
  data => {
    console.log('Work list:', data);
    this.workListData = data;
  }
);
```

---

#### `loadCharts(params: DashboardQueryDTO): Observable<any>`

Loads chart configurations and data for the dashboard.

**Parameters:**
- `params` (DashboardQueryDTO): Chart query parameters
  - `dashboardId`: string - Dashboard identifier
  - `userId`: string - User identifier
  - `chartIds?`: string[] - Optional specific chart IDs

**Returns:**
- `Observable<any>` - Array of chart configurations and data

**Example:**
```typescript
const params: DashboardQueryDTO = {
  dashboardId: 'main-dashboard',
  userId: 'user123'
};

this.dashboardService.loadCharts(params).subscribe(
  charts => {
    console.log('Charts loaded:', charts);
    this.charts = charts;
  }
);
```

**Response Format:**
```json
{
  "charts": [
    {
      "chartId": "chart1",
      "type": "bar",
      "title": "Issues by Supplier",
      "data": [...],
      "config": {...}
    }
  ]
}
```

---

#### `getDataForDashboardChart(params: DashboardQueryDTO, hideLoadPanel?: boolean): Observable<any>`

Retrieves data for a specific dashboard chart.

**Parameters:**
- `params` (DashboardQueryDTO): Chart parameters
  - `chartId`: string - Chart identifier
  - `filters?`: object - Optional filters
- `hideLoadPanel` (boolean, optional): Hide loading indicator

**Returns:**
- `Observable<any>` - Chart data

**Example:**
```typescript
const params: DashboardQueryDTO = {
  chartId: 'supplier-issues',
  filters: {
    dateRange: 'last-30-days',
    status: 'open'
  }
};

this.dashboardService.getDataForDashboardChart(params).subscribe(
  data => this.chartData = data
);
```

---

#### `getDrillDownData(params: DashboardQueryDTO): Observable<any>`

Retrieves detailed drill-down data when a user clicks on a chart element.

**Parameters:**
- `params` (DashboardQueryDTO): Drill-down parameters
  - `chartId`: string
  - `dataPoint`: any - Clicked data point information

**Returns:**
- `Observable<any>` - Detailed drill-down data

**Example:**
```typescript
onChartPointClick(event: any) {
  const params: DashboardQueryDTO = {
    chartId: 'supplier-chart',
    dataPoint: {
      supplierId: event.target.data.supplierId,
      category: event.target.data.category
    }
  };

  this.dashboardService.getDrillDownData(params).subscribe(
    details => this.showDetailModal(details)
  );
}
```

---

#### `getDashboardPreferences(params: DashboardQueryDTO): Observable<any>`

Retrieves user-specific dashboard preferences.

**Parameters:**
- `params` (DashboardQueryDTO): User and dashboard identifiers

**Returns:**
- `Observable<any>` - User preferences

**Example:**
```typescript
this.dashboardService.getDashboardPreferences({
  userId: 'user123',
  dashboardId: 'main'
}).subscribe(prefs => {
  this.applyPreferences(prefs);
});
```

---

#### `updateDashboardPrefs(params: SQMDashboardPrefsDTO): Observable<any>`

Updates user dashboard preferences.

**Parameters:**
- `params` (SQMDashboardPrefsDTO): Preference updates
  - `userId`: string
  - `dashboardId`: string
  - `preferences`: object - Preference settings

**Returns:**
- `Observable<any>` - Update confirmation

**Example:**
```typescript
const params: SQMDashboardPrefsDTO = {
  userId: 'user123',
  dashboardId: 'main',
  preferences: {
    defaultView: 'grid',
    chartsPerRow: 2,
    autoRefresh: true,
    refreshInterval: 300000 // 5 minutes
  }
};

this.dashboardService.updateDashboardPrefs(params).subscribe(
  response => console.log('Preferences saved')
);
```

---

#### `addChartToDashboard(params: DashboardQueryDTO): Observable<any>`

Adds a new chart to the user's dashboard.

**Parameters:**
- `params` (DashboardQueryDTO): Chart addition parameters
  - `dashboardId`: string
  - `chartId`: string
  - `position?`: number

**Returns:**
- `Observable<any>` - Addition confirmation

---

#### `removeChartFromDashboard(params: DashboardQueryDTO): Observable<any>`

Removes a chart from the user's dashboard.

**Parameters:**
- `params` (DashboardQueryDTO): Chart removal parameters
  - `dashboardId`: string
  - `chartId`: string

**Returns:**
- `Observable<any>` - Removal confirmation

---

#### `getActionCountData(params: DashboardCountRequestDTO): Observable<any>`

Retrieves action count data for dashboard metrics.

**Parameters:**
- `params` (DashboardCountRequestDTO): Count query parameters

**Returns:**
- `Observable<any>` - Action count data

---

## Chart Configuration API

### ChartConfigFactory

Factory class for creating chart configurations.

**Import**:
```typescript
import { ChartConfigFactory } from './utils/chart-config.factory';
```

---

#### `static createBarChartConfig(options?: Partial<IBarChartOptions>): IBarChartOptions`

Creates a bar chart configuration with defaults.

**Parameters:**
- `options` (Partial<IBarChartOptions>, optional): Configuration overrides

**Returns:**
- `IBarChartOptions` - Complete bar chart configuration

**Example:**
```typescript
const config = ChartConfigFactory.createBarChartConfig({
  dataSource: [
    { category: 'A', value: 100 },
    { category: 'B', value: 150 }
  ],
  title: { text: 'Sales Data' },
  series: [{
    argumentField: 'category',
    valueField: 'value',
    name: 'Sales'
  }]
});
```

---

#### `static createGaugeConfig(options?: Partial<IGaugeOptions>): IGaugeOptions`

Creates a circular gauge chart configuration.

**Parameters:**
- `options` (Partial<IGaugeOptions>, optional): Configuration overrides

**Returns:**
- `IGaugeOptions` - Complete gauge configuration

**Example:**
```typescript
const gaugeConfig = ChartConfigFactory.createGaugeConfig({
  value: 75,
  startValue: 0,
  endValue: 100,
  rangeContainer: {
    ranges: [
      { startValue: 0, endValue: 40, color: '#c62828' },
      { startValue: 40, endValue: 70, color: '#f57c00' },
      { startValue: 70, endValue: 100, color: '#388e3c' }
    ]
  }
});
```

---

#### `static createSupplierChartConfig(options?: Partial<ISupplierChartOptions>): ISupplierChartOptions`

Creates a supplier-specific chart configuration.

**Parameters:**
- `options` (Partial<ISupplierChartOptions>, optional): Configuration overrides

**Returns:**
- `ISupplierChartOptions` - Complete supplier chart configuration

**Example:**
```typescript
const supplierConfig = ChartConfigFactory.createSupplierChartConfig({
  dataSource: supplierData,
  supplierField: 'supplierName',
  countField: 'issueCount',
  enableDrillDown: true,
  maxSuppliersDisplayed: 10
});
```

---

#### `static applyModernTheme<T>(config: T, theme?: ChartTheme): T`

Applies modern theme styling to a chart configuration.

**Parameters:**
- `config` (T): Base chart configuration
- `theme` (ChartTheme, optional): Custom theme (uses default if not provided)

**Returns:**
- `T` - Chart configuration with theme applied

**Example:**
```typescript
let config = ChartConfigFactory.createBarChartConfig({...});
config = ChartConfigFactory.applyModernTheme(config);
```

---

#### `static applyAnimations<T>(config: T, duration?: number, easing?: string): T`

Applies animation settings to a chart.

**Parameters:**
- `config` (T): Base configuration
- `duration` (number, optional): Animation duration in ms
- `easing` (string, optional): Easing function

**Returns:**
- `T` - Configuration with animations

**Example:**
```typescript
const animated = ChartConfigFactory.applyAnimations(
  config,
  500,
  'easeOutCubic'
);
```

---

#### `static applyResponsiveSettings<T>(config: T, containerWidth: number): T`

Applies responsive settings based on container width.

**Parameters:**
- `config` (T): Base configuration
- `containerWidth` (number): Width in pixels

**Returns:**
- `T` - Configuration with responsive adjustments

**Example:**
```typescript
const responsive = ChartConfigFactory.applyResponsiveSettings(
  config,
  window.innerWidth
);
```

---

#### `static enableDrillDown<T>(config: T, onPointClick: (e: any) => void): T`

Enables drill-down functionality for a chart.

**Parameters:**
- `config` (T): Base configuration
- `onPointClick` (Function): Click handler function

**Returns:**
- `T` - Configuration with drill-down enabled

**Example:**
```typescript
const drillDownConfig = ChartConfigFactory.enableDrillDown(
  config,
  (e) => {
    console.log('Point clicked:', e.target.data);
    this.showDetails(e.target.data);
  }
);
```

---

#### `static setDefaultTheme(theme: ChartTheme): void`

Sets the default theme for all charts.

**Parameters:**
- `theme` (ChartTheme): Theme to set as default

**Returns:**
- `void`

**Example:**
```typescript
ChartConfigFactory.setDefaultTheme(customTheme);
```

---

## Data Models and Interfaces

### IBarChartOptions

Interface for bar chart configuration.

```typescript
interface IBarChartOptions {
  type?: 'bar' | 'stackedbar';
  rotated?: boolean;
  barWidth?: number;
  barPadding?: number;
  cornerRadius?: number;
  series?: IChartSeries[];
  commonSeriesSettings?: Partial<IChartSeries>;
  argumentAxis?: IChartAxis;
  valueAxis?: IChartAxis;
  title?: IChartTitle;
  legend?: IChartLegend;
  tooltip?: IChartTooltip;
  animation?: IChartAnimation;
  palette?: string | string[];
  dataSource?: any[];
  size?: IChartSize;
  export?: IChartExport;
  onPointClick?: (e: any) => void;
  onLegendClick?: (e: any) => void;
}
```

### IGaugeOptions

Interface for gauge chart configuration.

```typescript
interface IGaugeOptions {
  type?: 'gauge' | 'circular';
  value?: number;
  subvalues?: number[];
  startValue?: number;
  endValue?: number;
  geometry?: IGaugeGeometry;
  scale?: IGaugeScale;
  rangeContainer?: IGaugeRangeContainer;
  valueIndicator?: IValueIndicator;
  title?: IChartTitle;
  tooltip?: IChartTooltip;
  animation?: IChartAnimation;
  size?: IChartSize;
  export?: IChartExport;
}
```

### ISupplierChartOptions

Interface for supplier-specific charts.

```typescript
interface ISupplierChartOptions extends IBarChartOptions {
  supplierField?: string;
  countField?: string;
  colorByStatus?: boolean;
  statusField?: string;
  enableDrillDown?: boolean;
  maxSuppliersDisplayed?: number;
}
```

### IChartAnimation

Animation configuration interface.

```typescript
interface IChartAnimation {
  enabled: boolean;
  duration: number;
  easing: string;
  maxPointCountSupported?: number;
}
```

### IChartTooltip

Tooltip configuration interface.

```typescript
interface IChartTooltip {
  enabled?: boolean;
  shared?: boolean;
  format?: string;
  customizeTooltip?: (pointInfo: any) => any;
  font?: IChartFont;
  border?: IChartBorder;
  paddingLeftRight?: number;
  paddingTopBottom?: number;
  cornerRadius?: number;
}
```

### ChartType Enum

Supported chart types.

```typescript
enum ChartType {
  BAR = 'bar',
  LINE = 'line',
  AREA = 'area',
  PIE = 'pie',
  DONUT = 'doughnut',
  GAUGE = 'gauge',
  STACKED_BAR = 'stackedbar',
  STACKED_AREA = 'stackedarea',
  SPLINE = 'spline'
}
```

### ChartDataState Enum

Chart data loading states.

```typescript
enum ChartDataState {
  INITIAL = 'initial',
  LOADING = 'loading',
  LOADED = 'loaded',
  REFRESHING = 'refreshing',
  ERROR = 'error',
  EMPTY = 'empty'
}
```

## Utility Functions API

### Chart Formatter Utilities

**Import**:
```typescript
import {
  formatCurrency,
  formatPercent,
  formatLargeNumber,
  createTooltipFormatter,
  createAxisLabelFormatter
} from './utils/chart-formatter.util';
```

---

#### `formatCurrency(value: number, includeCents?: boolean, currencySymbol?: string): string`

Formats a number as currency.

**Parameters:**
- `value` (number): Value to format
- `includeCents` (boolean, optional): Include decimal places (default: true)
- `currencySymbol` (string, optional): Currency symbol (default: '$')

**Returns:**
- `string` - Formatted currency string

**Example:**
```typescript
formatCurrency(1234.56);           // "$1,234.56"
formatCurrency(1234.56, false);    // "$1,235"
formatCurrency(1234.56, true, '€'); // "€1,234.56"
```

---

#### `formatPercent(value: number, decimals?: number, isDecimal?: boolean): string`

Formats a number as percentage.

**Parameters:**
- `value` (number): Value to format
- `decimals` (number, optional): Decimal places (default: 2)
- `isDecimal` (boolean, optional): Value is decimal (0.5 = 50%) (default: false)

**Returns:**
- `string` - Formatted percentage string

**Example:**
```typescript
formatPercent(75.5);         // "75.50%"
formatPercent(0.755, 2, true); // "75.50%"
formatPercent(75.555, 1);    // "75.6%"
```

---

#### `formatLargeNumber(value: number, decimals?: number): string`

Formats large numbers with abbreviations (K, M, B, T).

**Parameters:**
- `value` (number): Value to format
- `decimals` (number, optional): Decimal places (default: 1)

**Returns:**
- `string` - Formatted abbreviated number

**Example:**
```typescript
formatLargeNumber(1500);        // "1.5K"
formatLargeNumber(1500000);     // "1.5M"
formatLargeNumber(1500000000);  // "1.5B"
```

---

#### `createTooltipFormatter(options: TooltipFormatterOptions): Function`

Creates a custom tooltip formatter function.

**Parameters:**
- `options` (object): Formatter options
  - `valueFormat`: 'number' | 'currency' | 'percent' | 'abbreviated'
  - `valueDecimals`: number
  - `dateFormat`: string
  - `includeSeriesName`: boolean

**Returns:**
- `Function` - Tooltip formatter function

**Example:**
```typescript
const formatter = createTooltipFormatter({
  valueFormat: 'currency',
  valueDecimals: 2,
  includeSeriesName: true
});

const config = ChartConfigFactory.createBarChartConfig({
  tooltip: {
    enabled: true,
    customizeTooltip: formatter
  }
});
```

---

#### `createAxisLabelFormatter(options: AxisLabelFormatterOptions): Function`

Creates an axis label formatter function.

**Parameters:**
- `options` (object): Formatter options
  - `format`: 'number' | 'currency' | 'percent' | 'abbreviated'
  - `decimals`: number
  - `prefix`: string
  - `suffix`: string

**Returns:**
- `Function` - Axis label formatter

**Example:**
```typescript
const formatter = createAxisLabelFormatter({
  format: 'abbreviated',
  decimals: 1
});

const config = ChartConfigFactory.createBarChartConfig({
  valueAxis: {
    label: {
      customizeText: formatter
    }
  }
});
```

---

### Chart Data Transformer

**Import**:
```typescript
import { transformChartData } from './utils/chart-data.transformer';
```

#### `transformChartData(data: any[], options: TransformOptions): ChartData[]`

Transforms raw data into chart-compatible format.

**Parameters:**
- `data` (any[]): Raw data array
- `options` (object): Transform options
  - `argumentField`: string
  - `valueField`: string
  - `aggregation?`: AggregationMethod

**Returns:**
- `ChartData[]` - Transformed data

**Example:**
```typescript
const rawData = [
  { date: '2025-01-01', amount: 100, category: 'A' },
  { date: '2025-01-01', amount: 150, category: 'A' },
  { date: '2025-01-02', amount: 200, category: 'A' }
];

const transformed = transformChartData(rawData, {
  argumentField: 'date',
  valueField: 'amount',
  aggregation: AggregationMethod.SUM
});
```

## Backend Endpoints

### Base URL
`https://api.example.com/api/dashboard/v2`

### Endpoints

#### GET /supplier-dashboard
Retrieves supplier dashboard data.

**Request:**
```
GET /api/dashboard/v2/supplier-dashboard?businessUnit=BU001&supplierId=SUP123
```

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Query Parameters:**
- `businessUnit` (required): Business unit identifier
- `supplierId` (optional): Filter by supplier
- `startDate` (optional): Date range start
- `endDate` (optional): Date range end

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "supplierMetrics": {...},
    "topIssues": [...]
  }
}
```

---

#### GET /charts
Retrieves chart configurations and data.

**Request:**
```
GET /api/dashboard/v2/charts?dashboardId=main&userId=user123
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "charts": [
      {
        "chartId": "chart1",
        "type": "bar",
        "config": {...},
        "data": [...]
      }
    ]
  }
}
```

---

#### GET /chart-data
Retrieves data for a specific chart.

**Request:**
```
GET /api/dashboard/v2/chart-data?chartId=supplier-chart&filters=...
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": [
    { "category": "A", "value": 100 },
    { "category": "B", "value": 150 }
  ]
}
```

---

#### GET /drill-down
Retrieves drill-down details.

**Request:**
```
GET /api/dashboard/v2/drill-down?chartId=chart1&dataPoint=...
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "details": [...],
    "metadata": {...}
  }
}
```

---

#### GET /preferences
Retrieves user dashboard preferences.

**Request:**
```
GET /api/dashboard/v2/preferences?userId=user123&dashboardId=main
```

**Response:** 200 OK
```json
{
  "success": true,
  "data": {
    "defaultView": "grid",
    "chartsPerRow": 2,
    "autoRefresh": true
  }
}
```

---

#### PUT /preferences
Updates user dashboard preferences.

**Request:**
```
PUT /api/dashboard/v2/preferences
Content-Type: application/json

{
  "userId": "user123",
  "dashboardId": "main",
  "preferences": {
    "defaultView": "grid",
    "autoRefresh": true
  }
}
```

**Response:** 200 OK
```json
{
  "success": true,
  "message": "Preferences updated successfully"
}
```

---

#### POST /charts/add
Adds a chart to the dashboard.

**Request:**
```
POST /api/dashboard/v2/charts/add
Content-Type: application/json

{
  "dashboardId": "main",
  "chartId": "new-chart",
  "position": 2
}
```

**Response:** 201 Created
```json
{
  "success": true,
  "message": "Chart added successfully",
  "chartId": "new-chart"
}
```

---

#### DELETE /charts/{chartId}
Removes a chart from the dashboard.

**Request:**
```
DELETE /api/dashboard/v2/charts/chart1?dashboardId=main
```

**Response:** 200 OK
```json
{
  "success": true,
  "message": "Chart removed successfully"
}
```

## Authentication and Authorization

### Authentication

All API endpoints require authentication via Bearer token.

**Header Format:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Example:**
```typescript
const headers = new HttpHeaders({
  'Authorization': `Bearer ${this.authService.getToken()}`,
  'Content-Type': 'application/json'
});

this.http.get('/api/dashboard/charts', { headers }).subscribe(...);
```

### Authorization

Chart access is controlled by user permissions:

- **View**: Can view dashboard and charts
- **Edit**: Can add/remove charts, modify preferences
- **Admin**: Full access including chart management

**Permission Check:**
```typescript
if (this.authService.hasPermission('dashboard.charts.view')) {
  // Load charts
}
```

## Error Handling

### Error Response Format

All errors follow a consistent format:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {...}
  }
}
```

### Common Error Codes

- `AUTH_REQUIRED` (401): Authentication required
- `PERMISSION_DENIED` (403): Insufficient permissions
- `NOT_FOUND` (404): Resource not found
- `VALIDATION_ERROR` (400): Invalid request data
- `SERVER_ERROR` (500): Internal server error
- `RATE_LIMIT_EXCEEDED` (429): Too many requests

### Error Handling Example

```typescript
this.dashboardService.getChartData(params).subscribe(
  data => this.chartData = data,
  error => {
    switch(error.error.code) {
      case 'AUTH_REQUIRED':
        this.router.navigate(['/login']);
        break;
      case 'PERMISSION_DENIED':
        this.showError('You do not have permission to view this chart');
        break;
      case 'NOT_FOUND':
        this.showError('Chart not found');
        break;
      default:
        this.showError('An error occurred loading the chart');
    }
  }
);
```

## Rate Limiting

### Limits

- **Standard User**: 100 requests per minute
- **Power User**: 500 requests per minute
- **API Client**: 1000 requests per minute

### Rate Limit Headers

Response includes rate limit information:

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640995200
```

### Handling Rate Limits

```typescript
this.http.get('/api/dashboard/charts').subscribe(
  response => {
    const limit = response.headers.get('X-RateLimit-Limit');
    const remaining = response.headers.get('X-RateLimit-Remaining');

    if (parseInt(remaining) < 10) {
      console.warn('Approaching rate limit');
    }
  }
);
```

---

## Appendix

### TypeScript Type Definitions

Complete type definitions are available in:
- `models/chart-options.interface.ts`
- `config/chart-constants.ts`
- `config/chart-themes.config.ts`

### Additional Resources

- [DevExtreme Chart API](https://js.devexpress.com/Documentation/ApiReference/UI_Components/dxChart/)
- [Dashboard README](./README.md)
- [User Guide](./USER_GUIDE.md)

---

**Last Updated**: 2025-10-28
**API Version**: v2.0
**Contact**: dashboard-team@example.com
