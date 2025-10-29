# DevExtreme Chart Style Integration Guide

## Overview

This guide documents the chart-specific style hooks and integration patterns for DevExtreme components used in the TIP dashboard system.

**DevExtreme Version**: 24.1.3
**Theme File**: `devExTheme.css` (689KB, 20,501 lines)
**Override File**: `devex-chart-overrides.css`
**Custom Theme**: `custom-chart-theme.css`

## File Structure

```
code/client/src/sm_client/styles/
├── devExTheme.css                    # Core DevExtreme theme (DO NOT MODIFY)
├── devex-chart-overrides.css         # Chart-specific overrides (NEW)
├── custom-chart-theme.css            # Custom CSS variables & utilities (NEW)
└── DEVEX_CHART_INTEGRATION_GUIDE.md  # This documentation
```

## DevExtreme Theme Analysis

### Core CSS Variables (from devExTheme.css)

The `devExTheme.css` file defines the following core variables that can be leveraged:

```css
:root {
  --dx-font-size-heading-1: 29px;
  --dx-font-size-heading-2: 24px;
  --dx-font-size-heading-3: 20px;
  --dx-font-size-heading-4: 16px;
  --dx-font-size-heading-5: 14px;
  --dx-font-size-heading-6: 10px;
  --dx-font-size-xl: 29px;
  --dx-font-size-lg: 24px;
  --dx-font-size-md: 18px;
  --dx-font-size-sm: 16px;
  --dx-font-size-xs: 10px;
  --dx-list-item-padding-inline: 5px;
  --dx-list-item-padding-block: 5px;
}
```

### Key DevExtreme Chart Classes

The following CSS classes are used by DevExtreme chart components:

#### Chart Container
- `.dx-chart` - Main chart container
- `.dx-chart-container` - Inner chart container

#### Chart Elements
- `.dx-chart-title` - Chart title element
- `.dx-chart-subtitle` - Chart subtitle element
- `.dx-chart-legend` - Legend container
- `.dx-legend-item` - Individual legend items
- `.dx-legend-marker` - Legend color markers

#### Axes & Grid
- `.dx-axis-label` - Axis label text
- `.dx-tick-label` - Tick mark labels
- `.dx-gridline` - Grid lines
- `.dx-axis-line` - Axis lines

#### Data Series
- `.dx-chart-series` - Series container
- `.dx-chart-series-point` - Individual data points
- `.dx-chart-series-line` - Line chart series
- `.dx-chart-series-bar` - Bar chart series
- `.dx-chart-series-area` - Area chart series

#### Tooltips
- `.dx-chart-tooltip` - Tooltip container
- `.dx-tooltip-arrow` - Tooltip pointer

## Integration Strategy

### 1. Non-Destructive Override Approach

We use a layered approach that preserves the original `devExTheme.css` file:

```html
<!-- CSS Loading Order (in angular.json or index.html) -->
<link rel="stylesheet" href="styles/devExTheme.css">           <!-- 1. Base theme -->
<link rel="stylesheet" href="styles/custom-chart-theme.css">   <!-- 2. Custom variables -->
<link rel="stylesheet" href="styles/devex-chart-overrides.css"><!-- 3. Chart overrides -->
```

### 2. CSS Specificity Strategy

Our overrides use `!important` selectively and rely on:
- Higher specificity selectors
- CSS variable fallbacks
- Logical ordering in the cascade

### 3. CSS Variable Mapping

Map DevExtreme variables to our custom theme:

```css
/* Example mapping in custom-chart-theme.css */
:root {
  /* Map our variables to DevExtreme patterns */
  --chart-font-size-xl: var(--dx-font-size-xl, 29px);
  --chart-font-size-lg: var(--dx-font-size-lg, 24px);
}
```

## Usage Guide

### Applying Modern Chart Styles

#### Option 1: Use Utility Classes

```typescript
// In your component TypeScript
export class DashboardComponent {
  chartOptions = {
    elementAttr: {
      class: 'chart-modern-primary chart-elevated'
    }
  };
}
```

#### Option 2: Apply Custom Classes in Template

```html
<!-- In your component template -->
<div class="widget-chart chart-elevated">
  <dx-chart
    [dataSource]="chartData"
    [elementAttr]="{ class: 'chart-modern-primary' }">
    <!-- Chart configuration -->
  </dx-chart>
</div>
```

#### Option 3: Use Theme Variants

Available theme classes:
- `.chart-modern-primary` - Primary blue theme
- `.chart-modern-success` - Green success theme
- `.chart-modern-warning` - Orange warning theme
- `.chart-modern-error` - Red error theme
- `.chart-elevated` - Adds elevation shadow
- `.chart-compact` - Compact layout variant

### Programmatic Styling

```typescript
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {
  chartConfig: any;

  ngOnInit() {
    this.chartConfig = {
      // Apply custom CSS class
      elementAttr: { class: 'chart-modern-primary chart-elevated' },

      // Use CSS variables in configuration
      title: {
        font: {
          family: 'var(--chart-font-family-primary)',
          size: 'var(--chart-font-size-xl)',
          weight: 600
        }
      },

      // Tooltip styling
      tooltip: {
        enabled: true,
        customizeTooltip: (arg: any) => {
          return {
            html: `<div style="
              background: var(--chart-tooltip-bg);
              color: var(--chart-tooltip-text-color);
              padding: var(--chart-spacing-sm) var(--chart-spacing-md);
              border-radius: var(--chart-tooltip-border-radius);
              font-family: var(--chart-font-family-primary);
            ">${arg.valueText}</div>`
          };
        }
      },

      // Color palette from custom theme
      palette: [
        'var(--chart-accent-color-1)',
        'var(--chart-accent-color-2)',
        'var(--chart-accent-color-3)',
        'var(--chart-accent-color-4)',
        'var(--chart-accent-color-5)',
        'var(--chart-accent-color-6)',
        'var(--chart-accent-color-7)'
      ]
    };
  }
}
```

## Color Contrast Compliance

All color combinations have been tested for WCAG 2.1 Level AA compliance:

### Primary Text on White Background
- **Color**: `#212121` on `#ffffff`
- **Contrast Ratio**: 15.8:1 ✓ (Exceeds 4.5:1 requirement)

### Secondary Text on White Background
- **Color**: `#757575` on `#ffffff`
- **Contrast Ratio**: 4.6:1 ✓ (Meets 4.5:1 requirement)

### Primary Color for Large Text
- **Color**: `#1976d2` on `#ffffff`
- **Contrast Ratio**: 4.5:1 ✓ (Meets 3:1 requirement for large text)

### White Text on Primary Background
- **Color**: `#ffffff` on `#1976d2`
- **Contrast Ratio**: 4.5:1 ✓ (Meets 4.5:1 requirement)

## Testing Accessibility

### Using Browser DevTools

#### Chrome DevTools
1. Open DevTools (F12)
2. Select "Elements" tab
3. Select a chart element
4. In "Styles" pane, find color properties
5. Click the color swatch
6. View "Contrast ratio" section
7. Verify ✓ (checkmark) appears for AA compliance

#### Firefox DevTools
1. Open DevTools (F12)
2. Go to "Accessibility" tab
3. Enable "Check for issues"
4. Select contrast issues
5. View contrast ratio for all text elements

### Automated Testing
```bash
# Using axe-core for automated accessibility testing
npm install --save-dev axe-core
```

```typescript
// In your test file
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

it('should not have accessibility violations', async () => {
  const results = await axe(document.body);
  expect(results).toHaveNoViolations();
});
```

## Responsive Breakpoints

The chart styles are responsive and adjust at the following breakpoints:

- **Desktop**: > 1024px (default styles)
- **Tablet**: ≤ 1024px (reduced spacing, smaller fonts)
- **Mobile Landscape**: ≤ 768px (compact layout, no hover effects)
- **Mobile Portrait**: ≤ 480px (minimal spacing, vertical stacking)

## Animation Standards

All animations use Material Design timing functions:

- **Instant feedback**: 100ms
- **Quick transitions**: 200ms
- **Standard transitions**: 300ms
- **Deliberate transitions**: 500ms

Easing functions:
- **Standard**: `cubic-bezier(0.4, 0.0, 0.2, 1)`
- **Decelerate**: `cubic-bezier(0.0, 0.0, 0.2, 1)`
- **Accelerate**: `cubic-bezier(0.4, 0.0, 1, 1)`

## Browser Compatibility

Tested and compatible with:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Considerations

1. **CSS Variables**: Modern browsers support CSS variables with excellent performance
2. **Transitions**: Hardware-accelerated transforms used where possible
3. **Selectors**: Kept simple to minimize specificity wars
4. **File Size**: Override file is ~13KB (minified ~8KB)

## Troubleshooting

### Styles Not Applying

**Issue**: Custom styles not appearing

**Solution**:
1. Verify CSS load order in `angular.json` or `index.html`
2. Check browser console for CSS loading errors
3. Clear browser cache (Ctrl+Shift+Del)
4. Verify class names match exactly (case-sensitive)

### Color Contrast Warnings

**Issue**: Accessibility warnings in DevTools

**Solution**:
1. Use pre-defined CSS variables (already tested for contrast)
2. Test custom colors with contrast checker tools
3. Refer to WCAG 2.1 guidelines for minimum ratios

### Animation Performance

**Issue**: Janky animations on mobile devices

**Solution**:
1. Animations automatically disabled on devices with `prefers-reduced-motion`
2. Use CSS transforms instead of position/top/left
3. Test on actual devices, not just emulators

## Migration Notes

### Existing Charts

To apply the new theme to existing charts:

1. Add CSS class to chart container:
   ```html
   <div class="widget-chart chart-elevated">
   ```

2. Update chart configuration to use CSS variables:
   ```typescript
   palette: [
     'var(--chart-accent-color-1)',
     'var(--chart-accent-color-2)',
     // ... etc
   ]
   ```

3. Test accessibility with browser DevTools

4. Verify responsive behavior at all breakpoints

## Future Enhancements

Potential future improvements (not in current scope):

- Custom DevExtreme theme builder configuration
- Additional chart type specific styles
- Advanced animation configurations
- Theme switching capability (light/dark toggle)

## Support & Documentation

- **DevExtreme Docs**: https://js.devexpress.com/Documentation/Guide/
- **Material Design**: https://material.io/design
- **WCAG Guidelines**: https://www.w3.org/WAI/WCAG21/quickref/

## Version History

- **v1.0.0** (2025-01-28): Initial release with complete theme foundation
