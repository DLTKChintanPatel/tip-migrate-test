/**
 * Chart Themes Configuration
 *
 * TypeScript configuration for dashboard chart theming.
 * Provides type-safe color palettes, animation settings, and typography mappings
 * that correspond to the CSS custom properties defined in custom-chart-theme.css.
 *
 * @version 1.0.0
 * @created 2025-01-28
 */

/**
 * Color palette interface
 */
export interface ColorPalette {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  secondary: string;
  secondaryLight: string;
  secondaryDark: string;
  accent: string[];
  semantic: SemanticColors;
  background: BackgroundColors;
  text: TextColors;
  border: BorderColors;
}

/**
 * Semantic colors for status indication
 */
export interface SemanticColors {
  success: string;
  warning: string;
  error: string;
  info: string;
}

/**
 * Background and surface colors
 */
export interface BackgroundColors {
  primary: string;
  secondary: string;
  tertiary: string;
  elevated: string;
}

/**
 * Text colors with WCAG AA compliance
 */
export interface TextColors {
  primary: string;
  secondary: string;
  tertiary: string;
  disabled: string;
  onPrimary: string;
  onDark: string;
}

/**
 * Border and divider colors
 */
export interface BorderColors {
  light: string;
  medium: string;
  dark: string;
  divider: string;
}

/**
 * Typography configuration
 */
export interface Typography {
  fontFamilies: FontFamilies;
  fontSizes: FontSizes;
  fontWeights: FontWeights;
  lineHeights: LineHeights;
  letterSpacing: LetterSpacing;
}

/**
 * Font family definitions
 */
export interface FontFamilies {
  primary: string;
  secondary: string;
  monospace: string;
}

/**
 * Font size scale
 */
export interface FontSizes {
  xs: string;
  sm: string;
  base: string;
  md: string;
  lg: string;
  xl: string;
  xxl: string;
}

/**
 * Font weight values
 */
export interface FontWeights {
  light: number;
  regular: number;
  medium: number;
  semibold: number;
  bold: number;
}

/**
 * Line height values
 */
export interface LineHeights {
  tight: number;
  normal: number;
  relaxed: number;
}

/**
 * Letter spacing values
 */
export interface LetterSpacing {
  tight: string;
  normal: string;
  wide: string;
}

/**
 * Animation timing configuration
 */
export interface AnimationConfig {
  durations: AnimationDurations;
  easing: AnimationEasing;
}

/**
 * Animation duration values
 */
export interface AnimationDurations {
  instant: number;
  fast: number;
  normal: number;
  slow: number;
  slower: number;
}

/**
 * Animation easing functions
 */
export interface AnimationEasing {
  standard: string;
  decelerate: string;
  accelerate: string;
  sharp: string;
  easeInOut: string;
}

/**
 * Spacing scale
 */
export interface Spacing {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  xxl: string;
}

/**
 * Border radius values
 */
export interface BorderRadius {
  sm: string;
  md: string;
  lg: string;
  full: string;
}

/**
 * Complete theme configuration
 */
export interface ChartTheme {
  name: string;
  colors: ColorPalette;
  typography: Typography;
  animation: AnimationConfig;
  spacing: Spacing;
  borderRadius: BorderRadius;
}

/**
 * Material Design inspired color palette
 * Matches CSS custom properties in custom-chart-theme.css
 */
export const materialColorPalette: ColorPalette = {
  primary: '#1976d2',
  primaryLight: '#42a5f5',
  primaryDark: '#0d47a1',
  secondary: '#388e3c',
  secondaryLight: '#66bb6a',
  secondaryDark: '#1b5e20',
  accent: [
    '#1976d2', // Blue - Primary
    '#388e3c', // Green - Success
    '#f57c00', // Orange - Warning
    '#7b1fa2', // Purple - Info
    '#c62828', // Red - Error
    '#00796b', // Teal - Neutral
    '#5d4037', // Brown - Alternative
    '#0288d1', // Light Blue
    '#689f38', // Light Green
    '#fbc02d', // Yellow
  ],
  semantic: {
    success: '#388e3c',
    warning: '#f57c00',
    error: '#c62828',
    info: '#1976d2',
  },
  background: {
    primary: '#ffffff',
    secondary: '#f5f5f5',
    tertiary: '#eeeeee',
    elevated: '#ffffff',
  },
  text: {
    primary: '#212121',
    secondary: '#757575',
    tertiary: '#9e9e9e',
    disabled: '#bdbdbd',
    onPrimary: '#ffffff',
    onDark: '#ffffff',
  },
  border: {
    light: '#e0e0e0',
    medium: '#bdbdbd',
    dark: '#757575',
    divider: '#e0e0e0',
  },
};

/**
 * Typography configuration matching custom-chart-theme.css
 */
export const defaultTypography: Typography = {
  fontFamilies: {
    primary: "'Roboto', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
    secondary: "'Open Sans', 'Segoe UI', Arial, sans-serif",
    monospace: "'Roboto Mono', 'Consolas', 'Courier New', monospace",
  },
  fontSizes: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    md: '1.125rem',   // 18px
    lg: '1.25rem',    // 20px
    xl: '1.5rem',     // 24px
    xxl: '2rem',      // 32px
  },
  fontWeights: {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  letterSpacing: {
    tight: '-0.02em',
    normal: '0',
    wide: '0.02em',
  },
};

/**
 * Animation configuration matching Material Design motion
 */
export const defaultAnimation: AnimationConfig = {
  durations: {
    instant: 100,    // ms
    fast: 200,       // ms
    normal: 300,     // ms
    slow: 500,       // ms
    slower: 700,     // ms
  },
  easing: {
    standard: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
    decelerate: 'cubic-bezier(0.0, 0.0, 0.2, 1)',
    accelerate: 'cubic-bezier(0.4, 0.0, 1, 1)',
    sharp: 'cubic-bezier(0.4, 0.0, 0.6, 1)',
    easeInOut: 'cubic-bezier(0.42, 0, 0.58, 1)',
  },
};

/**
 * Spacing scale
 */
export const defaultSpacing: Spacing = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  xxl: '3rem',     // 48px
};

/**
 * Border radius values
 */
export const defaultBorderRadius: BorderRadius = {
  sm: '0.25rem',   // 4px
  md: '0.5rem',    // 8px
  lg: '1rem',      // 16px
  full: '9999px',  // Full circle
};

/**
 * Default chart theme configuration
 */
export const defaultChartTheme: ChartTheme = {
  name: 'Material Design',
  colors: materialColorPalette,
  typography: defaultTypography,
  animation: defaultAnimation,
  spacing: defaultSpacing,
  borderRadius: defaultBorderRadius,
};

/**
 * Dark mode color palette override
 */
export const darkColorPalette: Partial<ColorPalette> = {
  background: {
    primary: '#121212',
    secondary: '#1e1e1e',
    tertiary: '#2c2c2c',
    elevated: '#1e1e1e',
  },
  text: {
    primary: '#ffffff',
    secondary: '#b0b0b0',
    tertiary: '#8a8a8a',
    disabled: '#5a5a5a',
    onPrimary: '#000000',
    onDark: '#ffffff',
  },
  border: {
    light: '#3a3a3a',
    medium: '#505050',
    dark: '#707070',
    divider: '#3a3a3a',
  },
  // Adjusted accent colors for better dark mode visibility
  accent: [
    '#42a5f5', // Lighter blue
    '#66bb6a', // Lighter green
    '#ffa726', // Lighter orange
    '#ab47bc', // Lighter purple
    '#ef5350', // Lighter red
    '#26a69a', // Lighter teal
    '#8d6e63', // Lighter brown
  ],
};

/**
 * Chart-specific configuration for DevExtreme charts
 */
export interface DevExtremeChartConfig {
  palette: string[];
  commonSeriesSettings?: any;
  legend?: any;
  tooltip?: any;
  title?: any;
  export?: any;
}

/**
 * Get DevExtreme chart configuration with theme applied
 */
export function getDevExtremeChartConfig(
  theme: ChartTheme = defaultChartTheme,
  customConfig: Partial<DevExtremeChartConfig> = {}
): DevExtremeChartConfig {
  return {
    palette: theme.colors.accent,

    commonSeriesSettings: {
      point: {
        size: 8,
        hoverStyle: {
          size: 10,
        },
      },
      ...customConfig.commonSeriesSettings,
    },

    legend: {
      verticalAlignment: 'bottom',
      horizontalAlignment: 'center',
      font: {
        family: theme.typography.fontFamilies.primary,
        size: parseInt(theme.typography.fontSizes.sm),
        color: theme.colors.text.secondary,
      },
      ...customConfig.legend,
    },

    tooltip: {
      enabled: true,
      font: {
        family: theme.typography.fontFamilies.primary,
        size: parseInt(theme.typography.fontSizes.sm),
      },
      ...customConfig.tooltip,
    },

    title: {
      font: {
        family: theme.typography.fontFamilies.primary,
        size: parseInt(theme.typography.fontSizes.xl),
        weight: theme.typography.fontWeights.semibold,
        color: theme.colors.text.primary,
      },
      ...customConfig.title,
    },

    export: {
      enabled: true,
      ...customConfig.export,
    },
  };
}

/**
 * Get CSS variable reference for programmatic access
 */
export function getCSSVariable(variableName: string): string {
  if (typeof window !== 'undefined' && window.getComputedStyle) {
    return getComputedStyle(document.documentElement)
      .getPropertyValue(`--chart-${variableName}`)
      .trim();
  }
  return '';
}

/**
 * Set CSS variable dynamically
 */
export function setCSSVariable(variableName: string, value: string): void {
  if (typeof document !== 'undefined') {
    document.documentElement.style.setProperty(`--chart-${variableName}`, value);
  }
}

/**
 * Apply theme to document
 */
export function applyTheme(theme: ChartTheme): void {
  const root = document.documentElement;

  // Apply color variables
  setCSSVariable('primary-color', theme.colors.primary);
  setCSSVariable('secondary-color', theme.colors.secondary);

  // Apply typography variables
  setCSSVariable('font-family', theme.typography.fontFamilies.primary);

  // Apply spacing variables
  setCSSVariable('spacing-md', theme.spacing.md);

  // Apply animation variables
  setCSSVariable('animation-duration', `${theme.animation.durations.normal}ms`);
  setCSSVariable('animation-easing', theme.animation.easing.standard);
}

/**
 * Detect and apply system color scheme preference
 */
export function applySystemColorScheme(): void {
  if (typeof window !== 'undefined' && window.matchMedia) {
    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyScheme = (isDark: boolean) => {
      if (isDark) {
        // Apply dark mode overrides
        Object.entries(darkColorPalette.background!).forEach(([key, value]) => {
          setCSSVariable(`bg-${key}`, value);
        });
        Object.entries(darkColorPalette.text!).forEach(([key, value]) => {
          setCSSVariable(`text-${key}`, value);
        });
        Object.entries(darkColorPalette.border!).forEach(([key, value]) => {
          setCSSVariable(`border-${key}`, value);
        });
      } else {
        // Reset to light mode (default CSS values)
        applyTheme(defaultChartTheme);
      }
    };

    // Apply initial scheme
    applyScheme(darkModeQuery.matches);

    // Listen for changes
    darkModeQuery.addEventListener('change', (e) => applyScheme(e.matches));
  }
}

/**
 * Color contrast checker for accessibility
 */
export function getContrastRatio(foreground: string, background: string): number {
  // Convert hex to RGB
  const hexToRgb = (hex: string): number[] => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? [
          parseInt(result[1], 16),
          parseInt(result[2], 16),
          parseInt(result[3], 16),
        ]
      : [0, 0, 0];
  };

  // Calculate relative luminance
  const getLuminance = (rgb: number[]): number => {
    const [r, g, b] = rgb.map((val) => {
      const normalized = val / 255;
      return normalized <= 0.03928
        ? normalized / 12.92
        : Math.pow((normalized + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const fgRgb = hexToRgb(foreground);
  const bgRgb = hexToRgb(background);

  const fgLuminance = getLuminance(fgRgb);
  const bgLuminance = getLuminance(bgRgb);

  const lighter = Math.max(fgLuminance, bgLuminance);
  const darker = Math.min(fgLuminance, bgLuminance);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Check if color combination meets WCAG AA standards
 */
export function meetsWCAG_AA(
  foreground: string,
  background: string,
  largeText: boolean = false
): boolean {
  const ratio = getContrastRatio(foreground, background);
  return largeText ? ratio >= 3 : ratio >= 4.5;
}

/**
 * Validate theme accessibility
 */
export function validateThemeAccessibility(theme: ChartTheme): {
  isValid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  // Check primary text on primary background
  if (!meetsWCAG_AA(theme.colors.text.primary, theme.colors.background.primary)) {
    issues.push('Primary text on primary background fails WCAG AA contrast');
  }

  // Check secondary text on primary background
  if (!meetsWCAG_AA(theme.colors.text.secondary, theme.colors.background.primary)) {
    issues.push('Secondary text on primary background fails WCAG AA contrast');
  }

  // Check white text on primary color
  if (!meetsWCAG_AA(theme.colors.text.onPrimary, theme.colors.primary)) {
    issues.push('Text on primary color fails WCAG AA contrast');
  }

  return {
    isValid: issues.length === 0,
    issues,
  };
}

/**
 * Export all configurations
 */
export default {
  defaultChartTheme,
  materialColorPalette,
  darkColorPalette,
  defaultTypography,
  defaultAnimation,
  defaultSpacing,
  defaultBorderRadius,
  getDevExtremeChartConfig,
  getCSSVariable,
  setCSSVariable,
  applyTheme,
  applySystemColorScheme,
  getContrastRatio,
  meetsWCAG_AA,
  validateThemeAccessibility,
};
