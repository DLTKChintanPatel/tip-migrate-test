# Dashboard Component Documentation

## Table of Contents
- [Overview](#overview)
- [Component Architecture](#component-architecture)
- [Configuration System](#configuration-system)
- [Chart Types](#chart-types)
- [Adding New Charts](#adding-new-charts)
- [Customizing Chart Themes](#customizing-chart-themes)
- [State Management](#state-management)
- [Data Integration Patterns](#data-integration-patterns)
- [Tab Implementation](#tab-implementation)
- [Performance Optimization](#performance-optimization)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)

## Overview

The Dashboard Component is a comprehensive data visualization system built with Angular and DevExtreme charts. It provides a modern, accessible, and performant interface for displaying various types of charts including bar charts, circular gauges, line charts, and more.

### Key Features
- **Modern Visual Design**: Material Design-inspired theming with smooth animations
- **Type-Safe Configuration**: Comprehensive TypeScript interfaces for all chart options
- **Responsive Layout**: Adapts to different screen sizes (mobile, tablet, desktop)
- **Accessibility**: WCAG 2.1 Level AA compliant with keyboard navigation support
- **Performance Optimized**: Lazy loading, virtual scrolling, and animation throttling
- **Extensible Architecture**: Factory pattern for easy chart creation and customization

### Technology Stack
- **Framework**: Angular 15+
- **Charts**: DevExtreme 23.2+
- **State Management**: RxJS + Angular Services
- **Styling**: Custom CSS with Material Design tokens
- **TypeScript**: 4.9+

## Component Architecture

### Directory Structure

```
dashboard/
├── config/                          # Configuration files
│   ├── chart-themes.config.ts       # Theme definitions and color palettes
│   ├── chart-constants.ts           # Constants, enums, defaults
│   ├── bar-chart-defaults.config.ts # Bar chart specific configs
│   ├── gauge-chart-defaults.config.ts # Gauge chart specific configs
│   ├── supplier-chart-defaults.config.ts # Supplier chart configs
│   └── index.ts                     # Barrel export
├── models/                          # TypeScript interfaces
│   ├── chart-options.interface.ts   # All chart option interfaces
│   └── index.ts                     # Barrel export
├── utils/                           # Utility functions
│   ├── chart-config.factory.ts      # Chart configuration factory
│   ├── chart-formatter.util.ts      # Number/date formatters
│   ├── chart-data.transformer.ts    # Data transformation utilities
│   ├── performance-monitor.util.ts  # Performance monitoring
│   └── index.ts                     # Barrel export
├── chartWizard/                     # Chart wizard feature
│   ├── chartWizard.component.ts
│   ├── chartWizard.service.ts
│   ├── chartWizard.html
│   └── chartWizard.module.ts
├── dataManager/                     # Data management feature
│   ├── dataManager.component.ts
│   ├── dataManager.service.ts
│   ├── dataManager.state.ts
│   └── dataManager.module.ts
├── dashboard.component.ts           # Main dashboard component
├── dashboard.service.ts             # Dashboard business logic
├── dashboard.state.ts               # Dashboard state management
├── dashboard.html                   # Dashboard template
├── dashboard.module.ts              # Dashboard module definition
└── README.md                        # This file
```

### Component Layers

```
┌──────────────────────────────────────┐
│       Presentation Layer             │
│  (Components, Templates, Styles)     │
├──────────────────────────────────────┤
│      Business Logic Layer            │
│  (Services, State Management)        │
├──────────────────────────────────────┤
│     Configuration Layer              │
│  (Factories, Utilities, Formatters)  │
├──────────────────────────────────────┤
│         Data Layer                   │
│  (Models, Interfaces, Constants)     │
└──────────────────────────────────────┘
```

## Configuration System

### Chart Configuration Factory

The `ChartConfigFactory` class provides a centralized way to create and configure charts with consistent settings.

```typescript
import { ChartConfigFactory } from './utils/chart-config.factory';

// Create a basic bar chart
const barChartConfig = ChartConfigFactory.createBarChartConfig({
  dataSource: myData,
  title: { text: 'Sales by Region' },
  palette: 'Material'
});

// Create a gauge chart
const gaugeConfig = ChartConfigFactory.createGaugeConfig({
  value: 75,
  startValue: 0,
  endValue: 100
});

// Apply theme to any chart
const themedConfig = ChartConfigFactory.applyModernTheme(barChartConfig);
```

### Configuration Files

#### 1. chart-themes.config.ts

Defines color palettes, typography, animations, and theme system.

```typescript
import {
  defaultChartTheme,
  materialColorPalette,
  applyTheme
} from './config/chart-themes.config';

// Use default Material Design theme
const theme = defaultChartTheme;

// Access color palette
const primaryColor = materialColorPalette.primary;
const accentColors = materialColorPalette.accent;

// Apply theme to document
applyTheme(defaultChartTheme);
```

**Key exports:**
- `defaultChartTheme`: Complete theme configuration
- `materialColorPalette`: Material Design colors
- `darkColorPalette`: Dark mode colors
- `applyTheme()`: Apply theme to DOM
- `meetsWCAG_AA()`: Check color contrast
- `validateThemeAccessibility()`: Validate entire theme

#### 2. chart-constants.ts

Centralized constants for animation timings, geometry, and enums.

```typescript
import {
  CHART_ANIMATION_DURATION,
  BAR_CHART_GEOMETRY,
  ChartType,
  DEFAULT_TOOLTIP_CONFIG
} from './config/chart-constants';

// Use predefined constants
const animationDuration = CHART_ANIMATION_DURATION.NORMAL; // 300ms
const barWidth = BAR_CHART_GEOMETRY.DEFAULT_BAR_WIDTH;    // 40px

// Use enums for type safety
const chartType: ChartType = ChartType.BAR;
```

**Key exports:**
- **Animation**: `CHART_ANIMATION_DURATION`, `EASING_FUNCTIONS`
- **Defaults**: `DEFAULT_TOOLTIP_CONFIG`, `DEFAULT_LEGEND_CONFIG`, `DEFAULT_ANIMATION_CONFIG`
- **Geometry**: `BAR_CHART_GEOMETRY`, `GAUGE_GEOMETRY`, `LINE_CHART_GEOMETRY`
- **Enums**: `ChartType`, `ChartMode`, `ChartDataState`, `AxisType`
- **Responsive**: `CHART_BREAKPOINTS`, `RESPONSIVE_CONFIG`
- **Formats**: `NUMBER_FORMATS`, `DATE_FORMATS`

#### 3. bar-chart-defaults.config.ts

Default configurations for bar charts.

```typescript
import { createBarChartOptions } from './config/bar-chart-defaults.config';

const options = createBarChartOptions({
  data: myData,
  title: 'My Bar Chart',
  enableDrillDown: true
});
```

#### 4. gauge-chart-defaults.config.ts

Default configurations for circular gauge charts.

```typescript
import {
  createGaugeOptions,
  validateGaugeData,
  generateAlarmRanges
} from './config/gauge-chart-defaults.config';

// Create gauge with alarm ranges
const gaugeOptions = createGaugeOptions({
  value: 75,
  alarmLow: 20,
  alertLow: 40,
  alertHigh: 80,
  alarmHigh: 90
});

// Validate data before rendering
const isValid = validateGaugeData(75, 0, 100);

// Generate color-coded ranges
const ranges = generateAlarmRanges(20, 40, 80, 90, 0, 100);
```

## Chart Types

### 1. Bar Charts

**Usage:**
```typescript
const config = ChartConfigFactory.createBarChartConfig({
  dataSource: [
    { category: 'Product A', value: 100 },
    { category: 'Product B', value: 150 },
    { category: 'Product C', value: 75 }
  ],
  series: [{
    argumentField: 'category',
    valueField: 'value',
    name: 'Sales'
  }],
  title: { text: 'Product Sales' }
});
```

**Features:**
- Vertical and horizontal orientations
- Stacked and grouped modes
- Custom bar widths and colors
- Drill-down support
- Responsive sizing

**Configuration:**
- `barWidth`: Bar width in pixels (default: 40)
- `rotated`: Horizontal bars when true
- `barPadding`: Padding between bars (0-1)
- `cornerRadius`: Rounded corners in pixels

### 2. Circular Gauge Charts

**Usage:**
```typescript
const config = ChartConfigFactory.createGaugeConfig({
  value: 65,
  startValue: 0,
  endValue: 100,
  rangeContainer: {
    ranges: [
      { startValue: 0, endValue: 40, color: '#c62828' },    // Red
      { startValue: 40, endValue: 70, color: '#f57c00' },   // Orange
      { startValue: 70, endValue: 100, color: '#388e3c' }   // Green
    ]
  }
});
```

**Features:**
- Color-coded ranges (alarm zones)
- Smooth pointer animations
- Custom scale intervals
- Two-color needle indicator
- Value label display

**Configuration:**
- `geometry`: Start/end angles for arc
- `valueIndicator`: Needle style and colors
- `scale`: Tick intervals and labels
- `rangeContainer`: Color-coded ranges

### 3. Line Charts

**Usage:**
```typescript
const config = ChartConfigFactory.createLineChartConfig({
  dataSource: timeSeriesData,
  series: [{
    argumentField: 'date',
    valueField: 'value',
    name: 'Trend'
  }],
  argumentAxis: {
    type: 'datetime' as any,
    label: { format: 'shortDate' }
  }
});
```

**Features:**
- Time-series support
- Multiple series
- Point markers
- Area fill
- Zoom and pan

### 4. Pie/Donut Charts

**Usage:**
```typescript
const config = ChartConfigFactory.createPieChartConfig({
  dataSource: distributionData,
  series: [{
    argumentField: 'category',
    valueField: 'value'
  }],
  legend: { visible: true }
});
```

**Features:**
- Segment labels
- Explosion effect
- Custom colors
- Legend integration
- Percentage display

### 5. Supplier Charts (Dashboard Specific)

**Usage:**
```typescript
const config = ChartConfigFactory.createSupplierChartConfig({
  dataSource: supplierData,
  supplierField: 'supplierName',
  countField: 'issueCount',
  enableDrillDown: true,
  maxSuppliersDisplayed: 10
});
```

**Features:**
- Top N suppliers display
- Drill-down to details
- Color-coded by status
- Sorted by count
- Responsive layout

## Adding New Charts

### Step 1: Prepare Your Data

```typescript
interface ChartData {
  argument: string | number | Date;
  value: number;
  series?: string;
}

const data: ChartData[] = [
  { argument: 'Jan', value: 100 },
  { argument: 'Feb', value: 150 },
  { argument: 'Mar', value: 125 }
];
```

### Step 2: Create Chart Configuration

```typescript
import { ChartConfigFactory } from './utils/chart-config.factory';

const config = ChartConfigFactory.createBarChartConfig({
  dataSource: data,
  title: { text: 'Monthly Data' },
  series: [{
    argumentField: 'argument',
    valueField: 'value',
    name: 'Values',
    type: ChartType.BAR
  }]
});
```

### Step 3: Add to Dashboard Template

```html
<!-- dashboard.html -->
<dx-chart
  [dataSource]="config.dataSource"
  [series]="config.series"
  [title]="config.title"
  [legend]="config.legend"
  [tooltip]="config.tooltip"
  [animation]="config.animation"
  [palette]="config.palette"
  (onPointClick)="onChartPointClick($event)">
</dx-chart>
```

### Step 4: Add Component Logic

```typescript
// dashboard.component.ts
export class DashboardComponent implements OnInit {
  chartConfig: IBarChartOptions;

  ngOnInit() {
    this.loadChartData();
  }

  loadChartData() {
    this.dashboardService.getChartData().subscribe(data => {
      this.chartConfig = ChartConfigFactory.createBarChartConfig({
        dataSource: data,
        title: { text: 'My Chart' }
      });
    });
  }

  onChartPointClick(e: any) {
    // Handle click events
    console.log('Clicked:', e.target.data);
  }
}
```

### Step 5: Add to Service

```typescript
// dashboard.service.ts
export class DashboardService {
  getChartData(): Observable<ChartData[]> {
    return this.http.get<ChartData[]>('/api/dashboard/chart-data');
  }
}
```

## Customizing Chart Themes

### Using Built-in Themes

```typescript
import { defaultChartTheme, darkColorPalette } from './config/chart-themes.config';

// Apply default theme
ChartConfigFactory.setDefaultTheme(defaultChartTheme);

// Create chart with theme
const config = ChartConfigFactory.createBarChartConfig(options);
const themedConfig = ChartConfigFactory.applyModernTheme(config);
```

### Creating Custom Themes

```typescript
import { ChartTheme, ColorPalette } from './config/chart-themes.config';

// Define custom color palette
const customPalette: ColorPalette = {
  primary: '#0066cc',
  primaryLight: '#3399ff',
  primaryDark: '#004080',
  secondary: '#00cc66',
  secondaryLight: '#33ff99',
  secondaryDark: '#008040',
  accent: ['#0066cc', '#00cc66', '#ff9900', '#cc0066'],
  semantic: {
    success: '#00cc66',
    warning: '#ff9900',
    error: '#cc0033',
    info: '#0066cc'
  },
  // ... rest of palette
};

// Create custom theme
const customTheme: ChartTheme = {
  name: 'Custom Theme',
  colors: customPalette,
  typography: defaultTypography,
  animation: defaultAnimation,
  spacing: defaultSpacing,
  borderRadius: defaultBorderRadius
};

// Apply custom theme
ChartConfigFactory.setDefaultTheme(customTheme);
```

### Theme Customization Options

1. **Colors**: Change primary, secondary, accent, and semantic colors
2. **Typography**: Customize fonts, sizes, and weights
3. **Animation**: Adjust durations and easing functions
4. **Spacing**: Modify margins, padding, and gaps
5. **Border Radius**: Change corner rounding

### Responsive Theme Adjustments

```typescript
// Apply responsive settings based on container width
const responsiveConfig = ChartConfigFactory.applyResponsiveSettings(
  config,
  containerWidth
);

// Container width < 576px (mobile)
// - Legend hidden
// - Smaller fonts
// - Narrower bars

// Container width < 768px (tablet)
// - Horizontal legend
// - Medium fonts
// - Medium bars

// Container width >= 768px (desktop)
// - Full features
// - Standard fonts
// - Full-width bars
```

## State Management

### Dashboard State

The dashboard uses a state management pattern with RxJS observables.

```typescript
// dashboard.state.ts
export interface DashboardState {
  charts: ChartState[];
  selectedTab: string;
  isLoading: boolean;
  error: string | null;
  filters: DashboardFilters;
}

export interface ChartState {
  id: string;
  type: ChartType;
  dataState: ChartDataState;
  config: IBarChartOptions | IGaugeOptions;
  data: any[];
}
```

### Using State in Components

```typescript
export class DashboardComponent {
  state$: Observable<DashboardState>;

  constructor(private dashboardService: DashboardService) {
    this.state$ = this.dashboardService.state$;
  }

  ngOnInit() {
    this.state$.subscribe(state => {
      console.log('Dashboard state:', state);
    });
  }

  updateFilters(filters: DashboardFilters) {
    this.dashboardService.updateFilters(filters);
  }
}
```

### State Management Best Practices

1. **Immutability**: Never mutate state directly
2. **Observables**: Use RxJS for reactive updates
3. **Error Handling**: Always handle error states
4. **Loading States**: Show loading indicators
5. **Optimistic Updates**: Update UI before API response

## Data Integration Patterns

### Pattern 1: Direct API Integration

```typescript
export class DashboardService {
  constructor(private http: HttpClient) {}

  getChartData(chartId: string): Observable<ChartData[]> {
    return this.http.get<ChartData[]>(`/api/charts/${chartId}/data`);
  }
}
```

### Pattern 2: Cached Data with Refresh

```typescript
export class DashboardService {
  private cache = new Map<string, Observable<any>>();

  getChartData(chartId: string, forceRefresh = false): Observable<ChartData[]> {
    if (!forceRefresh && this.cache.has(chartId)) {
      return this.cache.get(chartId);
    }

    const data$ = this.http.get<ChartData[]>(`/api/charts/${chartId}/data`)
      .pipe(shareReplay(1));

    this.cache.set(chartId, data$);
    return data$;
  }

  clearCache() {
    this.cache.clear();
  }
}
```

### Pattern 3: Real-time Data with WebSockets

```typescript
export class DashboardService {
  private socket: WebSocket;

  connectRealtime(chartId: string): Observable<ChartData> {
    return new Observable(observer => {
      this.socket = new WebSocket(`ws://api/charts/${chartId}/stream`);

      this.socket.onmessage = (event) => {
        observer.next(JSON.parse(event.data));
      };

      this.socket.onerror = (error) => {
        observer.error(error);
      };

      return () => this.socket.close();
    });
  }
}
```

### Pattern 4: Data Transformation

```typescript
import { transformChartData } from './utils/chart-data.transformer';

export class DashboardService {
  getTransformedData(chartId: string): Observable<ChartData[]> {
    return this.http.get<any[]>(`/api/charts/${chartId}/data`).pipe(
      map(rawData => transformChartData(rawData, {
        argumentField: 'date',
        valueField: 'amount',
        aggregation: AggregationMethod.SUM
      }))
    );
  }
}
```

## Tab Implementation

### Adding Additional Tabs

The dashboard supports multiple tabs for organizing different chart views.

**Step 1: Add Tab to Template**

```html
<!-- dashboard.html -->
<dx-tabs
  [dataSource]="tabs"
  [selectedIndex]="selectedTabIndex"
  (onItemClick)="onTabClick($event)">
</dx-tabs>

<div *ngIf="selectedTab === 'overview'">
  <!-- Overview charts -->
</div>

<div *ngIf="selectedTab === 'analysis'">
  <!-- Analysis charts -->
</div>

<div *ngIf="selectedTab === 'newTab'">
  <!-- New tab content -->
</div>
```

**Step 2: Add Tab to Component**

```typescript
export class DashboardComponent {
  tabs = [
    { id: 'overview', text: 'Overview' },
    { id: 'analysis', text: 'Analysis' },
    { id: 'newTab', text: 'New Tab' }
  ];

  selectedTab = 'overview';
  selectedTabIndex = 0;

  onTabClick(e: any) {
    this.selectedTab = e.itemData.id;
    this.selectedTabIndex = e.itemIndex;
    this.loadTabData(this.selectedTab);
  }

  loadTabData(tabId: string) {
    switch(tabId) {
      case 'overview':
        this.loadOverviewData();
        break;
      case 'analysis':
        this.loadAnalysisData();
        break;
      case 'newTab':
        this.loadNewTabData();
        break;
    }
  }
}
```

**Step 3: Add Tab State Management**

```typescript
export interface DashboardState {
  selectedTab: string;
  tabData: {
    [tabId: string]: {
      charts: ChartState[];
      isLoading: boolean;
      error: string | null;
    }
  };
}
```

### Tab Navigation Features

1. **Lazy Loading**: Load tab data only when tab is selected
2. **State Persistence**: Remember selected tab across page reloads
3. **Deep Linking**: Support direct URLs to specific tabs
4. **Keyboard Navigation**: Tab key navigation support
5. **Accessibility**: ARIA labels and roles

## Performance Optimization

### 1. Animation Throttling

Large datasets disable animations automatically:

```typescript
const config = ChartConfigFactory.createBarChartConfig({
  dataSource: largeDataset,
  animation: {
    enabled: largeDataset.length < DATA_THRESHOLDS.MAX_POINTS_WITH_ANIMATION,
    duration: CHART_ANIMATION_DURATION.NORMAL
  }
});
```

### 2. Lazy Loading

Charts load data on demand:

```typescript
@ViewChild('chartContainer') chartContainer: ElementRef;

ngAfterViewInit() {
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      this.loadChartData();
      observer.disconnect();
    }
  });

  observer.observe(this.chartContainer.nativeElement);
}
```

### 3. Virtual Scrolling

For large lists of charts:

```html
<cdk-virtual-scroll-viewport itemSize="400" class="chart-list">
  <div *cdkVirtualFor="let chart of charts">
    <app-chart [config]="chart.config"></app-chart>
  </div>
</cdk-virtual-scroll-viewport>
```

### 4. Memoization

Cache expensive calculations:

```typescript
import { memoize } from 'lodash-es';

const calculateChartData = memoize((rawData: any[], options: any) => {
  // Expensive transformation
  return transformedData;
});
```

### 5. Change Detection Strategy

Use OnPush for better performance:

```typescript
@Component({
  selector: 'app-chart',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChartComponent {
  @Input() config: IBarChartOptions;
}
```

### 6. Performance Monitoring

Monitor chart render performance:

```typescript
import { PerformanceMonitor } from './utils/performance-monitor.util';

const monitor = new PerformanceMonitor('chart-render');
monitor.start();

// Render chart
renderChart(config);

monitor.end();
monitor.logResults(); // Logs timing data
```

## Testing

### Unit Testing Charts

```typescript
import { TestBed } from '@angular/core/testing';
import { ChartConfigFactory } from './utils/chart-config.factory';

describe('ChartConfigFactory', () => {
  it('should create bar chart config', () => {
    const config = ChartConfigFactory.createBarChartConfig({
      dataSource: [{ arg: 'A', val: 10 }]
    });

    expect(config.type).toBe('bar');
    expect(config.dataSource.length).toBe(1);
  });

  it('should apply theme correctly', () => {
    const config = ChartConfigFactory.createBarChartConfig({});
    const themed = ChartConfigFactory.applyModernTheme(config);

    expect(themed.palette).toBeDefined();
    expect(themed.title.font.family).toContain('Roboto');
  });
});
```

### Integration Testing

```typescript
describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let service: DashboardService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DashboardComponent],
      providers: [DashboardService]
    });

    component = TestBed.createComponent(DashboardComponent).componentInstance;
    service = TestBed.inject(DashboardService);
  });

  it('should load chart data on init', fakeAsync(() => {
    spyOn(service, 'getChartData').and.returnValue(of(mockData));

    component.ngOnInit();
    tick();

    expect(service.getChartData).toHaveBeenCalled();
    expect(component.chartConfig).toBeDefined();
  }));
});
```

### Visual Regression Testing

Use Chromatic or Percy for visual diffs:

```typescript
// *.stories.ts
export const DefaultBarChart: Story = {
  args: {
    config: ChartConfigFactory.createBarChartConfig({
      dataSource: mockData
    })
  }
};
```

## Troubleshooting

### Common Issues

#### 1. Charts Not Rendering

**Problem**: Chart appears as blank space

**Solution**:
- Check that dataSource is not empty
- Verify series configuration has correct field names
- Ensure container has height set (min 300px)
- Check browser console for errors

```typescript
// Debug chart data
console.log('Chart data:', config.dataSource);
console.log('Series config:', config.series);
```

#### 2. Animations Not Working

**Problem**: Charts appear instantly without animation

**Solution**:
- Check that animation.enabled is true
- Verify data point count is below threshold
- Check browser supports CSS animations

```typescript
const config = ChartConfigFactory.createBarChartConfig({
  animation: {
    enabled: true,
    duration: 300
  }
});
```

#### 3. Theme Not Applied

**Problem**: Charts use default colors instead of custom theme

**Solution**:
- Verify theme is set before creating charts
- Check that applyTheme() is called
- Ensure CSS variables are loaded

```typescript
// Set theme first
ChartConfigFactory.setDefaultTheme(customTheme);

// Then create charts
const config = ChartConfigFactory.createBarChartConfig({});
const themed = ChartConfigFactory.applyModernTheme(config);
```

#### 4. Performance Issues

**Problem**: Dashboard is slow with many charts

**Solution**:
- Enable lazy loading for off-screen charts
- Reduce animation duration or disable for large datasets
- Use virtual scrolling for chart lists
- Implement pagination for data

```typescript
// Disable animations for large datasets
if (dataSource.length > 300) {
  config.animation.enabled = false;
}
```

#### 5. Tooltip Not Showing

**Problem**: Hover doesn't show tooltip

**Solution**:
- Verify tooltip.enabled is true
- Check tooltip configuration is valid
- Ensure chart has interactive mode enabled

```typescript
const config = ChartConfigFactory.createBarChartConfig({
  tooltip: {
    enabled: true,
    customizeTooltip: createTooltipFormatter({
      valueFormat: 'currency'
    })
  }
});
```

### Debug Mode

Enable debug logging:

```typescript
// In environment.ts
export const environment = {
  production: false,
  debug: {
    charts: true,
    performance: true
  }
};

// In component
if (environment.debug.charts) {
  console.log('Chart config:', this.chartConfig);
}
```

### Getting Help

1. **Check Documentation**: Review this README and JSDoc comments
2. **Search Issues**: Look for similar issues in project tracker
3. **DevExtreme Docs**: https://js.devexpress.com/Documentation/
4. **Contact Team**: Reach out to dashboard team for assistance

---

## Additional Resources

- [DevExtreme Chart API](https://js.devexpress.com/Documentation/ApiReference/UI_Components/dxChart/)
- [Material Design Guidelines](https://material.io/design)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [Angular Best Practices](https://angular.io/guide/styleguide)

## Changelog

See `RELEASE_NOTES.md` for detailed changelog of dashboard enhancements.

## License

Internal use only - Proprietary software

---

**Last Updated**: 2025-10-28
**Version**: 2.0.0
**Maintained by**: TIP Dashboard Team
