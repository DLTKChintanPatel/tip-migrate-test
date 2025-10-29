# Comprehensive Regression Test Plan
## Dashboard Enhancement Project - Quality Assurance

**Document Version:** 1.0
**Created:** 2025-10-28
**Test Scope:** All dashboard tabs, chart types, user interactions, and new enhancements
**Quality Standard:** ZERO tolerance for regression bugs (Production System)

---

## Table of Contents
1. [Executive Summary](#executive-summary)
2. [Test Environment Setup](#test-environment-setup)
3. [Test Cases (86 Total)](#test-cases)
4. [Bug Severity Guidelines](#bug-severity-guidelines)
5. [Test Execution Instructions](#test-execution-instructions)
6. [Sign-Off Criteria](#sign-off-criteria)

---

## Executive Summary

This document outlines the comprehensive regression testing strategy for the TIP Dashboard Enhancement Project. The testing scope includes:

- **3 Dashboard Tabs:** Summary, Charting, New Charts
- **4 Chart Types:** Bar, Line, Circular Gauge, Supplier Performance
- **3 User Roles:** Admin, Regular User, Supplier
- **Key Features:** Chart Wizard, Data Manager, Visual Enhancements, Accessibility

**Critical Requirements:**
- Zero functionality breaks in existing features
- All new enhancements validated and operational
- WCAG 2.1 Level AA accessibility compliance
- Cross-browser compatibility (Chrome, Firefox, Safari, Edge)
- Role-based access control functioning correctly

---

## Test Environment Setup

### Prerequisites
1. **Test Users:**
   - Admin user (allowDashboardConfig = "T")
   - Regular user (allowDashboardConfig = "F")
   - Supplier user (isSupplier = true)
   - Manager user (with supervisedLoginIdList)

2. **Test Data:**
   - Dashboard charts configured
   - Trends configured with email preferences
   - Work order data
   - Approval group assignments
   - Supplier performance data

3. **Browser Matrix:**
   - Chrome (latest 2 versions)
   - Firefox (latest 2 versions)
   - Safari (latest 2 versions)
   - Edge (latest 2 versions)

4. **Screen Readers (Accessibility):**
   - NVDA (Windows)
   - JAWS (Windows)
   - VoiceOver (macOS)

---

## Test Cases

### Category 1: Tab Navigation (8 Tests)

#### TC-001: Default Tab Load
- **Priority:** Critical
- **Preconditions:** User logged in, navigating to dashboard
- **Steps:**
  1. Navigate to dashboard URL
  2. Observe which tab is active
- **Expected:** Summary tab loads as active by default
- **Test Data:** Any valid user
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-002: Charting Tab Activation
- **Priority:** Critical
- **Steps:**
  1. From Summary tab, click "Charting" tab link
  2. Observe tab activation and content display
- **Expected:**
  - Charting tab becomes active
  - Summary tab becomes inactive
  - Charting tab content displays
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-003: New Charts Tab Activation
- **Priority:** High
- **Steps:**
  1. From any tab, click "New Charts" tab link
  2. Observe tab activation and content display
- **Expected:**
  - New Charts tab becomes active
  - Other tabs become inactive
  - New Charts tab loads 5 charts
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-004: Arrow Key Tab Navigation (Left)
- **Priority:** High
- **Steps:**
  1. Focus on active tab link (Summary)
  2. Press ArrowLeft key
  3. Observe tab change
- **Expected:** Previous tab (New Charts) becomes active (wraps around)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-005: Arrow Key Tab Navigation (Right)
- **Priority:** High
- **Steps:**
  1. Focus on active tab link (Summary)
  2. Press ArrowRight key
  3. Observe tab change
- **Expected:** Next tab (Charting) becomes active
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-006: Tab Key Navigation
- **Priority:** High
- **Steps:**
  1. Focus on first tab link
  2. Press Tab key repeatedly
  3. Observe focus movement
- **Expected:** Focus cycles through all tab links and interactive elements
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-007: Enter Key Tab Activation
- **Priority:** Medium
- **Steps:**
  1. Focus on inactive tab link using keyboard
  2. Press Enter key
- **Expected:** Tab activates and displays content
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-008: Tab State Persistence
- **Priority:** Medium
- **Steps:**
  1. Activate Charting tab
  2. Navigate to another page
  3. Return to dashboard
- **Expected:** Dashboard remembers last active tab (or defaults to Summary)
- **Test Note:** Verify business logic for tab memory
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

### Category 2: Summary Tab - Action Count Grid (12 Tests)

#### TC-009: Action Count Grid Display
- **Priority:** Critical
- **Steps:**
  1. Navigate to Summary tab
  2. Locate action count grid (login records)
- **Expected:** Grid displays with columns: Module, Count, User, Date
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-010: Action Count Grid Data Load
- **Priority:** Critical
- **Steps:**
  1. View action count grid
  2. Verify data displayed
- **Expected:** Grid populated with user's action count records
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-011: Work Order Call Board Grid
- **Priority:** High
- **Steps:**
  1. Locate work order call board grid on Summary tab
- **Expected:** Grid displays work order records with status indicators
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-012: Approval Group Grid
- **Priority:** High
- **Steps:**
  1. Locate approval group assigned grid
- **Expected:** Grid displays approval group assignments with counts
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-013: Total Counts Calculation
- **Priority:** Critical
- **Steps:**
  1. View total counts section (NC, CA, CH, AM, DM)
  2. Manually verify calculation against grid data
- **Expected:** Total counts match sum of grid records
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-014: Trend Grid Load
- **Priority:** High
- **Steps:**
  1. Locate trend management grid
- **Expected:** Grid displays configured trends with email preferences
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-015: Add Trend Row Button
- **Priority:** Medium
- **Steps:**
  1. Click "Add Trend Row" button (dashboardButton6)
  2. Enter trend configuration
  3. Save
- **Expected:** New trend row added to grid successfully
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-016: Remove Trend Row Button Disabled State
- **Priority:** Medium
- **Steps:**
  1. Deselect all trend rows
  2. Observe "Remove Trend Row" button state
- **Expected:** Button disabled when no rows selected
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-017: Remove Trend Row Button Enabled State
- **Priority:** Medium
- **Steps:**
  1. Select one or more trend rows
  2. Observe "Remove Trend Row" button state
- **Expected:** Button enabled when rows selected
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-018: Show Currently Logged In User
- **Priority:** High
- **Steps:**
  1. Click "Currently Logged In User" button (dashboardButton1)
- **Expected:** Grid filters to show current user's records only
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-019: Show Supervised By
- **Priority:** High
- **Preconditions:** User has supervised users
- **Steps:**
  1. Click "Show Supervised By" button (dashboardButton2)
- **Expected:** Grid displays records for supervised users
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-020: Refresh Queries
- **Priority:** Critical
- **Steps:**
  1. Click "Refresh Queries" button (dashboardButton4)
  2. Observe all grids
- **Expected:**
  - Loading indicators appear
  - All grids reload with fresh data
  - No console errors
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

### Category 3: Charting Tab - Chart Management (18 Tests)

#### TC-021: Add Chart Button Visibility (Admin)
- **Priority:** Critical
- **Preconditions:** Admin user (allowDashboardConfig = "T", not supplier)
- **Steps:**
  1. Navigate to Charting tab
  2. Locate "Add Chart" button
- **Expected:** Button visible and enabled
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-022: Add Chart Button Hidden (Regular User)
- **Priority:** Critical
- **Preconditions:** Regular user (allowDashboardConfig = "F")
- **Steps:**
  1. Navigate to Charting tab as regular user
  2. Look for "Add Chart" button
- **Expected:** Button not visible
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-023: Add Chart Modal Opens
- **Priority:** Critical
- **Steps:**
  1. Click "Add Chart" button (dashboardButton7)
- **Expected:**
  - Modal opens (id='AddChartToDashboardModal')
  - Dropdown populated with available charts
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-024: Chart Selection Dropdown Population
- **Priority:** High
- **Steps:**
  1. Open Add Chart modal
  2. Click chart selection dropdown
- **Expected:** Dropdown shows all available chart configurations from GDashboardConfigListForCreateDTO
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-025: Add Chart to Dashboard
- **Priority:** Critical
- **Steps:**
  1. Open Add Chart modal
  2. Select a chart from dropdown
  3. Click "Add" button
  4. Observe dashboard
- **Expected:**
  - Modal closes
  - Chart appears in sortable grid
  - Chart renders with data
  - No console errors
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-026: Duplicate Chart Warning
- **Priority:** High
- **Steps:**
  1. Add a chart to dashboard
  2. Attempt to add same chart again
- **Expected:**
  - Duplicate chart modal appears (id='DuplicateChartModal')
  - Warning message displays
  - Chart not added twice
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-027: Chart Appears in Sortable Grid
- **Priority:** High
- **Steps:**
  1. Add chart to dashboard
  2. Locate chart in grid
- **Expected:** Chart displayed in 2-column responsive grid layout
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-028: Chart Refresh Button
- **Priority:** Critical
- **Steps:**
  1. Locate any chart on dashboard
  2. Click individual chart refresh button
  3. Observe chart
- **Expected:**
  - Loading indicator appears
  - Chart data refreshes without page reload
  - Updated data displays
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-029: Remove Chart Button Opens Confirmation
- **Priority:** High
- **Steps:**
  1. Click remove button on any chart
- **Expected:** Confirmation modal opens (id='deleteChartFromDashboardModal')
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-030: Remove Chart from Dashboard
- **Priority:** Critical
- **Steps:**
  1. Click remove button on chart
  2. Confirm deletion in modal
  3. Observe dashboard
- **Expected:**
  - Modal closes
  - Chart removed from grid
  - Remaining charts reflow
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-031: Chart Order Drag and Drop
- **Priority:** High
- **Steps:**
  1. Drag a chart to different position in grid
  2. Drop chart
- **Expected:** Chart position updates immediately
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-032: Chart Order Persistence
- **Priority:** Critical
- **Steps:**
  1. Reorder charts via drag-and-drop
  2. Refresh page
  3. Observe chart order
- **Expected:** Chart order persists after page reload
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-033: Chart Order Database Save
- **Priority:** Critical
- **Steps:**
  1. Reorder charts
  2. Monitor network tab for API call
- **Expected:**
  - API call to SaveChartOrdersInGDashboardUser endpoint
  - Success response received
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-034: Data Manager Button Visibility (Admin)
- **Priority:** High
- **Preconditions:** allowDashboardConfig = "T"
- **Steps:**
  1. Navigate to Charting tab
  2. Locate "Data Manager" button
- **Expected:** Button visible and enabled
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-035: Data Manager Navigation
- **Priority:** High
- **Steps:**
  1. Click "Data Manager" button (dashboardButton8)
- **Expected:** Navigates to Data Manager component
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-036: Chart Wizard Button Visibility (Admin)
- **Priority:** High
- **Preconditions:** allowDashboardConfig = "T"
- **Steps:**
  1. Navigate to Charting tab
  2. Locate "Chart Wizard" button
- **Expected:** Button visible and enabled
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-037: Chart Wizard Navigation
- **Priority:** High
- **Steps:**
  1. Click "Chart Wizard" button (dashboardButton9)
- **Expected:** Navigates to Chart Wizard component
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-038: Supplier User Chart Display
- **Priority:** Critical
- **Preconditions:** Supplier user (isSupplier = true)
- **Steps:**
  1. Login as supplier user
  2. Navigate to Charting tab
- **Expected:**
  - Quality Performance chart displays
  - Delivery Performance chart displays
  - Internal user charts hidden
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

### Category 4: New Charts Tab (13 Tests)

#### TC-039: New Charts Tab Loads 5 Charts
- **Priority:** Critical
- **Steps:**
  1. Click "New Charts" tab
  2. Wait for charts to load
  3. Count charts displayed
- **Expected:** Exactly 5 charts display
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-040: Chart 1 - Performance Overview (Bar)
- **Priority:** Critical
- **Steps:**
  1. Navigate to New Charts tab
  2. Locate Chart 1
- **Expected:**
  - Chart title: "Performance Overview"
  - Chart type: Bar chart
  - Data renders correctly
  - No console errors
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-041: Chart 2 - Trend Analysis (Bar)
- **Priority:** Critical
- **Steps:**
  1. Navigate to New Charts tab
  2. Locate Chart 2
- **Expected:**
  - Chart title: "Trend Analysis"
  - Chart type: Bar chart
  - Data renders correctly
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-042: Chart 3 - Status Distribution (Bar)
- **Priority:** Critical
- **Steps:**
  1. Navigate to New Charts tab
  2. Locate Chart 3
- **Expected:**
  - Chart title: "Status Distribution"
  - Chart type: Bar chart
  - Data renders correctly
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-043: Chart 4 - Completion Rate (Circular Gauge)
- **Priority:** Critical
- **Steps:**
  1. Navigate to New Charts tab
  2. Locate Chart 4
- **Expected:**
  - Chart title: "Completion Rate"
  - Chart type: Circular gauge
  - Value displays (0-100%)
  - Color zones visible (green/red)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-044: Chart 5 - Workload Distribution (Bar)
- **Priority:** Critical
- **Steps:**
  1. Navigate to New Charts tab
  2. Locate Chart 5
- **Expected:**
  - Chart title: "Workload Distribution"
  - Chart type: Bar chart
  - Data renders correctly
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-045: Refresh New Chart Tab Button
- **Priority:** Critical
- **Steps:**
  1. Click "Refresh New Chart Tab" button (dashboardNewChartRefreshBtn)
  2. Observe all 5 charts
- **Expected:**
  - Loading indicator appears
  - All 5 charts refresh with new data
  - No console errors
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-046: Individual Chart Refresh (Chart 1)
- **Priority:** High
- **Steps:**
  1. Click individual refresh button for Chart 1
- **Expected:** Chart 1 refreshes independently
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-047: Individual Chart Refresh (Chart 2-5)
- **Priority:** High
- **Steps:**
  1. Click refresh buttons for Charts 2, 3, 4, 5 individually
- **Expected:** Each chart refreshes independently
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-048: Export New Chart Tab Button
- **Priority:** High
- **Steps:**
  1. Click "Export New Chart Tab" button (dashboardNewChartExportBtn)
- **Expected:** Chart data exports (verify format and content)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-049: New Tab Loading Indicator
- **Priority:** Medium
- **Steps:**
  1. Click New Charts tab
  2. Observe loading state
- **Expected:**
  - Loading indicator displays with spinner
  - aria-busy="true" set during load
  - Loading message visible
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-050: New Tab Error Handling
- **Priority:** High
- **Steps:**
  1. Simulate error (network disconnect or backend error)
  2. Navigate to New Charts tab
- **Expected:**
  - Error message displays with role="alert"
  - Error text visible: "Error loading chart data. Please try again."
  - No charts render with broken data
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-051: New Tab Data Lazy Loading
- **Priority:** Medium
- **Steps:**
  1. Navigate to dashboard (Summary tab active)
  2. Monitor network tab
  3. Switch to New Charts tab
- **Expected:**
  - Data loads only when tab activated (lazy load)
  - Not loaded on initial page load
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

### Category 5: Chart Wizard Component (10 Tests)

#### TC-052: Chart Wizard Grid Display
- **Priority:** High
- **Steps:**
  1. Navigate to Chart Wizard
  2. Observe grid
- **Expected:** Grid displays all configured charts with Edit/Delete buttons
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-053: Add New Chart Button
- **Priority:** Critical
- **Steps:**
  1. Click "Add New Chart" button (chartWizardButton2)
- **Expected:** Chart configuration modal opens
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-054: Chart Name Field
- **Priority:** Critical
- **Steps:**
  1. Open Add Chart modal
  2. Enter chart name
- **Expected:** Field accepts text input (no validation errors)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-055: Chart Type Dropdown
- **Priority:** Critical
- **Steps:**
  1. Open Add Chart modal
  2. Click Chart Type dropdown
- **Expected:** Options: Bar, Line, Gauge (or as configured)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-056: Dataset Dropdown Population
- **Priority:** Critical
- **Steps:**
  1. Open Add Chart modal
  2. Click Dataset dropdown
- **Expected:** Populated with available datasets from Data Manager
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-057: Axis Label Fields
- **Priority:** High
- **Steps:**
  1. Enter X-axis label
  2. Enter Y-axis label
- **Expected:** Both fields accept text input
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-058: Required Field Validation
- **Priority:** High
- **Steps:**
  1. Open Add Chart modal
  2. Click Save without filling required fields
- **Expected:** Validation errors display for required fields
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-059: Edit Existing Chart
- **Priority:** Critical
- **Steps:**
  1. Click Edit button on chart row
  2. Observe modal
- **Expected:**
  - Modal opens with chart data pre-populated
  - All fields editable
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-060: Save Chart Configuration
- **Priority:** Critical
- **Steps:**
  1. Fill all required fields
  2. Click Save button
- **Expected:**
  - Chart saved to database
  - Success message displays
  - Grid refreshes with new chart
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-061: Delete Chart
- **Priority:** High
- **Steps:**
  1. Click Delete button on chart row
  2. Confirm deletion
- **Expected:**
  - Chart deactivated/removed
  - Grid updates
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

### Category 6: Data Manager Component (11 Tests)

#### TC-062: Data Manager Grid Display
- **Priority:** High
- **Steps:**
  1. Navigate to Data Manager
  2. Observe grid
- **Expected:** Grid displays all datasets with Edit/Deactivate buttons
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-063: Add Dataset Button
- **Priority:** Critical
- **Steps:**
  1. Click "Add Dataset" button
- **Expected:** Dataset configuration modal opens
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-064: Dataset Type Radio Buttons
- **Priority:** High
- **Steps:**
  1. Open Add Dataset modal
  2. Observe dataset type options
- **Expected:** Two radio buttons: "Defined Dataset" and "Freeform Dataset"
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-065: Data Source Dropdown
- **Priority:** Critical
- **Steps:**
  1. Select "Defined Dataset"
  2. Click Data Source dropdown
- **Expected:** Options: NC, CA, IP, RI, FME, RSK, AM (module sources)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-066: Update Frequency Options
- **Priority:** High
- **Steps:**
  1. Click Update Frequency dropdown
- **Expected:** Options: Daily, Weekly, Monthly, Custom
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-067: Custom Frequency Fields
- **Priority:** Medium
- **Steps:**
  1. Select "Custom" frequency
  2. Observe additional fields
- **Expected:**
  - Number input field appears
  - Interval dropdown appears (hours, days, weeks)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-068: Query Builder Add Condition
- **Priority:** High
- **Steps:**
  1. Click "Add Condition" in Query Builder
  2. Configure condition
- **Expected:** New condition row added with field/operator/value selectors
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-069: Test Query Button
- **Priority:** Critical
- **Steps:**
  1. Configure query conditions
  2. Click "Test Query" button
- **Expected:**
  - Query executes against database
  - Result count displays
  - Validation feedback shown
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-070: Notification Template Selection
- **Priority:** Medium
- **Steps:**
  1. Locate notification template dropdowns
  2. Select "High Alert" template
  3. Select "Low Alert" template
- **Expected:** Both dropdowns populated with available templates
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-071: Save Dataset
- **Priority:** Critical
- **Steps:**
  1. Fill all required fields
  2. Click Save button
- **Expected:**
  - Dataset saved to database
  - Grid refreshes with new dataset
  - Available in Chart Wizard
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-072: Edit Dataset
- **Priority:** High
- **Steps:**
  1. Click Edit button on dataset row
  2. Modify configuration
  3. Save
- **Expected:** Dataset updates successfully
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

### Category 7: Visual Enhancements & Theme (8 Tests)

#### TC-073: Material Design Color Palette
- **Priority:** High
- **Steps:**
  1. Inspect chart colors across all chart types
  2. Compare to Material Design palette
- **Expected:**
  - Primary: #1976d2 (Material Blue)
  - Success: #4caf50 (Green)
  - Warning: #ff9800 (Orange)
  - Error: #f44336 (Red)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-074: Chart Animations Smooth
- **Priority:** Medium
- **Steps:**
  1. Refresh any chart
  2. Observe animation
- **Expected:**
  - Animation duration: 800ms
  - Easing: easeOutCubic (smooth deceleration)
  - No jittery or laggy animation
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-075: Tooltip Enhancements
- **Priority:** High
- **Steps:**
  1. Hover over chart data points
  2. Observe tooltip
- **Expected:**
  - Rich HTML formatting
  - Thousand separators for numbers (e.g., 1,234)
  - Date formatting (MMM dd, yyyy)
  - Shadow effect visible
  - Border: 1px light gray
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-076: Legend Improvements
- **Priority:** Medium
- **Steps:**
  1. View chart legend (if visible)
  2. Hover over legend items
- **Expected:**
  - Legend positioned bottom center
  - Horizontal orientation
  - Material Design font (Roboto)
  - Hover mode: includePoints (highlights chart)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-077: Gauge Chart Color Zones
- **Priority:** High
- **Steps:**
  1. View Completion Rate gauge (Chart 4 in New Tab)
  2. Observe color zones
- **Expected:**
  - 0-50%: Red zone (poor)
  - 50-75%: Yellow zone (fair)
  - 75-100%: Green zone (excellent)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-078: Supplier Chart Colors
- **Priority:** High
- **Preconditions:** Supplier user
- **Steps:**
  1. View Quality Performance chart
  2. View Delivery Performance chart
- **Expected:**
  - Quality chart: Green palette (#388e3c, #66bb6a)
  - Delivery chart: Blue/Red palette (On-time green, Late red)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-079: Chart Export Visual Quality
- **Priority:** Medium
- **Steps:**
  1. Export chart as PNG
  2. Export chart as PDF
  3. View exported files
- **Expected:**
  - High resolution (no pixelation)
  - Colors match on-screen display
  - Material Design background color applied
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-080: Responsive Chart Layout
- **Priority:** High
- **Steps:**
  1. Resize browser to tablet width (768px)
  2. Resize to mobile width (480px)
  3. Observe chart grid
- **Expected:**
  - Desktop (>1024px): 2-column grid
  - Tablet (768-1024px): 2-column grid (responsive)
  - Mobile (<768px): 1-column grid
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

### Category 8: Accessibility (WCAG AA) (11 Tests)

#### TC-081: Tab Order Logical Flow
- **Priority:** Critical
- **Steps:**
  1. Navigate dashboard using Tab key only
  2. Observe focus order
- **Expected:** Focus follows logical reading order (top-to-bottom, left-to-right)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-082: ARIA Labels on Chart Controls
- **Priority:** Critical
- **Steps:**
  1. Inspect chart refresh buttons
  2. Inspect chart remove buttons
- **Expected:**
  - aria-label includes chart name and action
  - Example: "Refresh Performance Overview bar chart"
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-083: Loading State Announces
- **Priority:** High
- **Steps:**
  1. Enable screen reader
  2. Refresh chart or tab
  3. Listen for announcement
- **Expected:**
  - aria-busy="true" during load
  - role="status" with aria-live="polite"
  - Screen reader announces loading state
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-084: Error Messages Have Alert Role
- **Priority:** Critical
- **Steps:**
  1. Trigger error (disconnect network, load New Tab)
  2. Inspect error message element
- **Expected:**
  - role="alert"
  - aria-live="assertive"
  - Screen reader announces immediately
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-085: Chart Images Have Descriptions
- **Priority:** High
- **Steps:**
  1. Inspect chart containers with screen reader
- **Expected:**
  - role="img"
  - aria-label describes chart (title, type, value)
  - Example: "Performance Overview bar chart showing 85% completion"
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-086: Keyboard Navigation (All Functions)
- **Priority:** Critical
- **Steps:**
  1. Navigate dashboard using keyboard only (no mouse)
  2. Test: Tab navigation, chart refresh, chart remove, modal open/close
- **Expected:** All functionality accessible via keyboard
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-087: Color Contrast Ratio (Text)
- **Priority:** Critical
- **Steps:**
  1. Use browser DevTools accessibility checker
  2. Check contrast for primary text (#212121 on #ffffff)
  3. Check contrast for secondary text (#757575 on #ffffff)
- **Expected:**
  - Primary text: ≥12.6:1 (Pass WCAG AAA)
  - Secondary text: ≥4.5:1 (Pass WCAG AA)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-088: Color Contrast Ratio (Semantic Colors)
- **Priority:** High
- **Steps:**
  1. Check contrast for error text (#f44336 on #ffffff)
  2. Check contrast for success text (#4caf50 on #ffffff)
- **Expected:**
  - Error: ≥3.9:1 (Pass WCAG AA for large text)
  - Success: ≥3.2:1 (Pass WCAG AA for large text)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-089: Focus Indicators Visible
- **Priority:** Critical
- **Steps:**
  1. Tab through all interactive elements
  2. Observe focus indicators
- **Expected:**
  - Visible focus outline on all elements
  - Minimum 2px solid border
  - High contrast color
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-090: Screen Reader Tab List Announcement
- **Priority:** High
- **Steps:**
  1. Enable screen reader
  2. Navigate to tab list
- **Expected:**
  - Announces: "Dashboard sections, tab list, 3 tabs"
  - Each tab announces name and selected state
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-091: Screen Reader Chart Update Announcements
- **Priority:** Medium
- **Steps:**
  1. Enable screen reader
  2. Refresh a chart
  3. Listen for announcement
- **Expected:**
  - Announces: "Chart updated" or similar
  - Uses #chartUpdateAnnouncer div (sr-only)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

### Category 9: Role-Based Access Control (9 Tests)

#### TC-092: Admin User All Features
- **Priority:** Critical
- **Preconditions:** Admin user (allowDashboardConfig = "T")
- **Steps:**
  1. Login as admin user
  2. Navigate to dashboard
  3. Check all feature visibility
- **Expected:**
  - All tabs visible
  - Add Chart button visible
  - Chart Wizard button visible
  - Data Manager button visible
  - Chart remove buttons visible
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-093: Regular User Limited Features
- **Priority:** Critical
- **Preconditions:** Regular user (allowDashboardConfig = "F")
- **Steps:**
  1. Login as regular user
  2. Check feature visibility
- **Expected:**
  - All tabs visible
  - Add Chart button hidden
  - Chart Wizard button hidden
  - Data Manager button hidden
  - Chart refresh buttons visible
  - Chart remove buttons hidden
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-094: Supplier User Supplier Charts Only
- **Priority:** Critical
- **Preconditions:** Supplier user (isSupplier = true)
- **Steps:**
  1. Login as supplier user
  2. Navigate to Charting tab
- **Expected:**
  - Quality Performance chart visible
  - Delivery Performance chart visible
  - Internal user charts hidden
  - Add Chart button hidden
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-095: Chart Wizard Access Denied
- **Priority:** High
- **Preconditions:** Regular user
- **Steps:**
  1. Attempt to access Chart Wizard directly (URL manipulation)
- **Expected:** Access denied or button not visible
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-096: Data Manager Access Denied
- **Priority:** High
- **Preconditions:** Regular user
- **Steps:**
  1. Attempt to access Data Manager directly (URL manipulation)
- **Expected:** Access denied or button not visible
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-097: Supervised User Data Access
- **Priority:** High
- **Preconditions:** Manager user with supervisedLoginIdList
- **Steps:**
  1. Login as manager
  2. Click "Show Supervised By"
  3. Observe data
- **Expected:** Can view supervised employee dashboards
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-098: SFE Module Access
- **Priority:** Medium
- **Preconditions:** User with moduleId = SFE
- **Steps:**
  1. Login as SFE user
  2. Navigate to Summary tab
- **Expected:** SFE Dashboard grid visible
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-099: Non-SFE User No SFE Dashboard
- **Priority:** Medium
- **Preconditions:** User without SFE module
- **Steps:**
  1. Login as non-SFE user
  2. Navigate to Summary tab
- **Expected:** SFE Dashboard grid hidden
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-100: Supplier User Trend Management Hidden
- **Priority:** High
- **Preconditions:** Supplier user
- **Steps:**
  1. Login as supplier
  2. Navigate to Summary tab
- **Expected:** Trend management section hidden
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

### Category 10: Integration Testing (8 Tests)

#### TC-101: Chart Wizard Creates Chart with New Theme
- **Priority:** Critical
- **Steps:**
  1. Create new chart via Chart Wizard
  2. Add chart to dashboard (Charting tab)
  3. Observe chart rendering
- **Expected:**
  - Chart renders with Material Design colors
  - Animations applied (800ms easeOutCubic)
  - Tooltips use enhanced formatting
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-102: Data Manager Dataset in Chart Wizard
- **Priority:** Critical
- **Steps:**
  1. Create new dataset in Data Manager
  2. Navigate to Chart Wizard
  3. Open Add Chart modal
  4. Check Dataset dropdown
- **Expected:** Newly created dataset appears in dropdown
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-103: User Preference Persistence (Chart Order)
- **Priority:** Critical
- **Steps:**
  1. Reorder charts on Charting tab
  2. Logout
  3. Login again
  4. Navigate to Charting tab
- **Expected:** Chart order persists across sessions
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-104: Backend Service Data Load
- **Priority:** Critical
- **Steps:**
  1. Open browser DevTools Network tab
  2. Load dashboard
  3. Monitor API calls
- **Expected:**
  - API calls successful (200 status)
  - Data returned in expected format
  - No 500 errors
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-105: Chart Wizard Edit Updates Dashboard
- **Priority:** High
- **Steps:**
  1. Add chart to dashboard
  2. Navigate to Chart Wizard
  3. Edit chart configuration (change title)
  4. Return to dashboard
  5. Refresh chart
- **Expected:** Chart title updates on dashboard
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-106: Data Manager Query Change Reflects
- **Priority:** High
- **Steps:**
  1. Create dataset with query
  2. Create chart using dataset
  3. Modify query in Data Manager
  4. Refresh chart on dashboard
- **Expected:** Chart data updates based on new query
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-107: Notification Template in Data Manager
- **Priority:** Medium
- **Steps:**
  1. Configure High Alert notification template
  2. Trigger alert condition (via data)
- **Expected:** Notification sent using correct template
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-108: Chart Export from Dashboard
- **Priority:** High
- **Steps:**
  1. Add chart to dashboard
  2. Right-click chart
  3. Select Export > PNG
- **Expected:**
  - Export menu appears
  - PNG file downloads
  - Chart rendered correctly in file
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

### Category 11: Edge Case Testing (10 Tests)

#### TC-109: Empty Dataset
- **Priority:** High
- **Steps:**
  1. Create chart with dataset returning no data
  2. Add to dashboard
  3. Observe chart
- **Expected:**
  - Chart displays "No data" message
  - No console errors
  - No chart crash
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-110: Very Large Dataset (1000+ rows)
- **Priority:** High
- **Steps:**
  1. Create dataset returning 1000+ rows
  2. Display in chart
  3. Observe performance
- **Expected:**
  - Chart renders without freezing
  - Animation completes smoothly
  - No browser lag
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-111: Null Values in Data
- **Priority:** High
- **Steps:**
  1. Create dataset with null values
  2. Display in chart
- **Expected:**
  - Chart handles nulls gracefully
  - Null values skipped or shown as 0
  - No console errors
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-112: Undefined Values in Data
- **Priority:** High
- **Steps:**
  1. Create dataset with undefined values
  2. Display in chart
- **Expected:**
  - Chart handles undefined gracefully
  - No "undefined" displayed in tooltips
  - No console errors
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-113: Special Characters in Data
- **Priority:** Medium
- **Steps:**
  1. Create dataset with special chars (<, >, &, ', ")
  2. Display in chart tooltip
- **Expected:**
  - Special characters escaped properly
  - No XSS vulnerability
  - Tooltip displays correctly
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-114: Rapid Clicking (Stress Test)
- **Priority:** Medium
- **Steps:**
  1. Rapidly click chart refresh button 20 times
  2. Observe behavior
- **Expected:**
  - No duplicate API calls
  - No race conditions
  - Chart updates correctly after clicking stops
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-115: Slow Network (Throttled)
- **Priority:** High
- **Steps:**
  1. Enable network throttling (Slow 3G)
  2. Load dashboard
  3. Refresh charts
- **Expected:**
  - Loading indicators display
  - Charts load eventually (no timeout)
  - Graceful degradation (no crash)
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-116: Concurrent User Actions
- **Priority:** Medium
- **Steps:**
  1. Start chart refresh
  2. Immediately switch tabs (before refresh completes)
  3. Observe behavior
- **Expected:**
  - No console errors
  - Refresh completes or cancels gracefully
  - No memory leaks
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-117: Long Chart Names
- **Priority:** Low
- **Steps:**
  1. Create chart with 100+ character name
  2. Display on dashboard
- **Expected:**
  - Chart name truncated with ellipsis
  - Full name in tooltip
  - Layout not broken
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-118: Maximum Charts on Dashboard
- **Priority:** Low
- **Steps:**
  1. Add maximum allowed charts to dashboard
  2. Observe performance
- **Expected:**
  - All charts render
  - Scrolling smooth
  - No performance degradation
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

### Category 12: Cross-Browser Compatibility (4 Tests)

#### TC-119: Chrome Compatibility
- **Priority:** Critical
- **Steps:**
  1. Test all features in Chrome (latest version)
- **Expected:** All tests pass in Chrome
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-120: Firefox Compatibility
- **Priority:** Critical
- **Steps:**
  1. Test all features in Firefox (latest version)
- **Expected:** All tests pass in Firefox
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-121: Safari Compatibility
- **Priority:** High
- **Steps:**
  1. Test all features in Safari (latest version)
- **Expected:** All tests pass in Safari
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

#### TC-122: Edge Compatibility
- **Priority:** High
- **Steps:**
  1. Test all features in Edge (latest version)
- **Expected:** All tests pass in Edge
- **Status:** ⬜ Not Tested | ✅ Pass | ❌ Fail

---

## Bug Severity Guidelines

### Critical (P1)
- **Definition:** System crash, data loss, security vulnerability, core functionality broken
- **Examples:**
  - Dashboard fails to load
  - Chart data not displaying
  - User cannot login
  - Role-based access control bypassed
- **Response:** Fix immediately, block deployment

### High (P2)
- **Definition:** Major feature not working, significant UX degradation, affects multiple users
- **Examples:**
  - Chart Wizard cannot save charts
  - Chart order not persisting
  - New Charts tab charts fail to render
- **Response:** Fix before deployment

### Medium (P3)
- **Definition:** Minor feature issue, workaround available, affects some users
- **Examples:**
  - Tooltip formatting incorrect
  - Animation stutters slightly
  - Legend positioning off
- **Response:** Fix in next sprint

### Low (P4)
- **Definition:** Cosmetic issue, minimal impact, rare edge case
- **Examples:**
  - Color slightly off from spec
  - Minor text alignment issue
  - Long chart name not truncated perfectly
- **Response:** Fix when time permits

---

## Test Execution Instructions

### Pre-Test Setup
1. **Environment:** Use staging/QA environment (not production)
2. **Test Data:** Ensure all test users and datasets configured
3. **Browser Setup:** Install latest versions of Chrome, Firefox, Safari, Edge
4. **Screen Reader:** Install NVDA (Windows) or enable VoiceOver (macOS)
5. **Network Tools:** Familiarize with browser DevTools Network and Console tabs

### Execution Process
1. **Execute tests in order** (category by category)
2. **Mark status** as you complete each test:
   - ⬜ Not Tested (default)
   - ✅ Pass (test passed)
   - ❌ Fail (test failed - create bug report)
3. **Document failures** immediately using bug report template
4. **Take screenshots/screen recordings** for all failures
5. **Note browser/environment** for each test execution

### Bug Reporting
When a test fails:
1. Open `BUG_REPORTS.md` (companion document)
2. Fill out bug report template completely
3. Assign severity (P1-P4)
4. Link to test case (TC-XXX)
5. Notify development team for P1/P2 bugs immediately

### Retest After Fixes
- **Retest** all failed test cases after bug fixes
- **Regression test** related functionality
- **Mark retested** with date and new status

---

## Sign-Off Criteria

### Mandatory Requirements for Deployment Approval

#### ✅ All Critical (P1) bugs resolved and retested
- Zero P1 bugs remaining
- All core functionality verified working

#### ✅ All High (P2) bugs resolved and retested
- Zero P2 bugs remaining or explicitly accepted by Product Owner
- Major features verified working

#### ✅ Test Pass Rate ≥ 95%
- At least 116 of 122 tests passing
- Failures must be P3/P4 only

#### ✅ Accessibility Compliance
- All WCAG AA tests passing (TC-081 through TC-091)
- Screen reader compatibility verified

#### ✅ Role-Based Access Control Verified
- All RBAC tests passing (TC-092 through TC-100)
- Security audit completed

#### ✅ Cross-Browser Testing Complete
- All browsers tested (Chrome, Firefox, Safari, Edge)
- No browser-specific blockers

#### ✅ Integration Testing Passed
- Chart Wizard integration verified
- Data Manager integration verified
- Backend service integration verified

#### ✅ No Console Errors
- Zero console errors during test execution
- Warnings reviewed and documented

### Sign-Off Template

```
DASHBOARD ENHANCEMENT PROJECT - REGRESSION TEST SIGN-OFF

Test Execution Completed By: ___________________________
Date: ___________________________

Test Results Summary:
- Total Test Cases: 122
- Passed: _____
- Failed: _____
- Pass Rate: _____%

Bug Summary:
- P1 (Critical): _____
- P2 (High): _____
- P3 (Medium): _____
- P4 (Low): _____

Accessibility: ⬜ Pass  ⬜ Fail
RBAC: ⬜ Pass  ⬜ Fail
Cross-Browser: ⬜ Pass  ⬜ Fail
Integration: ⬜ Pass  ⬜ Fail

Recommendation:
⬜ APPROVED for Production Deployment
⬜ CONDITIONAL APPROVAL (with documented exceptions)
⬜ NOT APPROVED (must address critical issues)

Comments:
_______________________________________________________________
_______________________________________________________________

Tester Signature: ___________________________  Date: __________
QA Lead Signature: __________________________  Date: __________
Product Owner Signature: ____________________  Date: __________
```

---

## Appendices

### A. Test Data Requirements
- **Admin User:** username, password, allowDashboardConfig = "T"
- **Regular User:** username, password, allowDashboardConfig = "F"
- **Supplier User:** username, password, isSupplier = true
- **Manager User:** username, password, supervisedLoginIdList not empty

### B. API Endpoints to Monitor
- `/api/dashboard/query` - Chart data load
- `/api/dashboard/config` - Chart configurations
- `/api/dashboard/saveOrder` - Chart order persistence
- `/api/chartWizard/create` - Chart creation
- `/api/dataManager/create` - Dataset creation

### C. Browser DevTools Checklist
- ✅ Network tab: Monitor API calls and response codes
- ✅ Console tab: Check for JavaScript errors
- ✅ Elements tab: Inspect ARIA attributes
- ✅ Lighthouse tab: Run accessibility audit
- ✅ Performance tab: Monitor load times

---

**Document End**

*This test plan is a living document and should be updated as new features are added or requirements change.*
