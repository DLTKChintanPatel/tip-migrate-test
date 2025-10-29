# Accessibility Testing Guide
## TIP Dashboard - WCAG 2.1 Level AA Compliance

**Agent**: Agent 8 - Accessibility and WCAG Compliance Specialist
**Date**: 2025-10-28
**Version**: 1.0.0

---

## Table of Contents

1. [Overview](#overview)
2. [Automated Testing](#automated-testing)
3. [Keyboard Navigation Testing](#keyboard-navigation-testing)
4. [Screen Reader Testing](#screen-reader-testing)
5. [Color Contrast Testing](#color-contrast-testing)
6. [Focus Management Testing](#focus-management-testing)
7. [ARIA Attributes Validation](#aria-attributes-validation)
8. [Testing Checklist](#testing-checklist)
9. [Known Issues and Limitations](#known-issues-and-limitations)

---

## Overview

This guide provides comprehensive testing procedures to verify WCAG 2.1 Level AA compliance for the TIP Dashboard application, specifically focusing on the chart enhancements and new tab implementation.

### Success Criteria

- ✓ Zero critical accessibility violations (axe DevTools)
- ✓ All interactive elements keyboard accessible
- ✓ Color contrast ratios meet WCAG AA standards
- ✓ Screen reader announces all content appropriately
- ✓ Focus indicators visible on all interactive elements
- ✓ Tab navigation follows ARIA best practices

---

## Automated Testing

### Tools Required

1. **axe DevTools Browser Extension**
   - Chrome: https://chrome.google.com/webstore (search "axe DevTools")
   - Firefox: https://addons.mozilla.org/firefox (search "axe DevTools")

2. **WAVE Browser Extension**
   - Chrome/Firefox: https://wave.webaim.org/extension/

3. **Lighthouse (Built into Chrome DevTools)**
   - Chrome: F12 → Lighthouse tab

### Testing Procedure

#### 1. axe DevTools Testing

**Steps:**
1. Open the Dashboard page
2. Open browser DevTools (F12)
3. Navigate to "axe DevTools" tab
4. Click "Scan ALL of my page"
5. Review results

**Expected Results:**
- 0 Critical issues
- 0 Serious issues
- Minor/Moderate issues acceptable if documented

**Test Each Tab:**
- Summary tab
- Charting tab
- New Charts tab

**Document Issues:**
```
Issue: [Description]
Impact: [Critical/Serious/Moderate/Minor]
Location: [Element selector]
Remediation: [Proposed fix]
```

#### 2. WAVE Testing

**Steps:**
1. Navigate to Dashboard
2. Click WAVE extension icon
3. Review errors, alerts, and features

**Expected Results:**
- 0 Errors
- Structural elements detected
- ARIA roles properly implemented
- Alternative text present for images

#### 3. Lighthouse Accessibility Audit

**Steps:**
1. Open Chrome DevTools (F12)
2. Go to Lighthouse tab
3. Select "Accessibility" category
4. Select "Desktop" mode
5. Click "Analyze page load"

**Expected Results:**
- Accessibility score: ≥ 95/100
- All automated checks pass
- Manual checks documented

---

## Keyboard Navigation Testing

### Test 1: Tab Navigation

**Objective:** Verify tab key navigates through all interactive elements in logical order

**Steps:**
1. Navigate to Dashboard
2. Press Tab key repeatedly
3. Observe focus indicator movement

**Expected Behavior:**
- Focus moves in logical order (top to bottom, left to right)
- All interactive elements receive focus
- Focus indicators clearly visible
- No focus traps
- Skip to content link appears first (if implemented)

**Test Sequence:**
1. Tab navigation (Summary/Charting/New Charts tabs)
2. Dashboard buttons (Currently Logged In User, etc.)
3. Grid/table elements
4. Chart refresh buttons
5. Chart remove buttons
6. Modal dialog elements (when opened)

**Pass Criteria:**
- [ ] All elements reachable via Tab
- [ ] Focus order is logical
- [ ] Focus indicators visible
- [ ] No keyboard traps

### Test 2: Arrow Key Navigation (Tabs)

**Objective:** Verify arrow keys navigate between dashboard tabs

**Steps:**
1. Focus on "Summary" tab (click or tab to it)
2. Press Right Arrow key
3. Observe focus moves to "Charting" tab
4. Press Right Arrow again
5. Observe focus moves to "New Charts" tab
6. Press Left Arrow key
7. Observe focus moves back

**Expected Behavior:**
- Right/Down Arrow: Move to next tab
- Left/Up Arrow: Move to previous tab
- End key: Jump to last tab
- Home key: Jump to first tab
- Arrow keys wrap around (last → first, first → last)

**Pass Criteria:**
- [ ] Arrow keys navigate between tabs
- [ ] Home/End keys work correctly
- [ ] Navigation wraps around
- [ ] Focus visible at all times

### Test 3: Enter/Space Activation

**Objective:** Verify Enter and Space keys activate buttons and links

**Steps:**
1. Tab to each button/link
2. Press Enter key
3. Verify action occurs
4. Repeat with Space key

**Elements to Test:**
- Dashboard tabs (Summary, Charting, New Charts)
- "Currently Logged In User" button
- "Refresh Queries" button
- Chart refresh buttons (icon buttons)
- Chart remove buttons (icon buttons)
- "Add Chart" button
- Modal dialog buttons (OK, Cancel, etc.)

**Pass Criteria:**
- [ ] Enter activates all buttons/links
- [ ] Space activates all buttons
- [ ] Actions occur correctly
- [ ] No page scroll on Space press

### Test 4: Escape Key (Modals)

**Objective:** Verify Escape key closes modal dialogs

**Steps:**
1. Open "Remove Chart" modal
2. Press Escape key
3. Verify modal closes
4. Repeat for all modals

**Modals to Test:**
- Remove Chart modal
- Add Chart modal
- Drill-down modal
- Warning messages

**Pass Criteria:**
- [ ] Escape closes all modals
- [ ] Focus returns to trigger element
- [ ] No side effects occur

---

## Screen Reader Testing

### Screen Readers to Use

**Windows:**
- NVDA (Free): https://www.nvaccess.org/download/
- JAWS (Commercial, demo available)

**Mac:**
- VoiceOver (Built-in): Cmd + F5

**Linux:**
- Orca (Built-in)

### Test 1: Page Structure Announcement

**Objective:** Verify screen reader announces page structure correctly

**NVDA Steps:**
1. Open Dashboard with NVDA running (Ctrl + Alt + N)
2. Press Insert + F7 (Elements List)
3. Verify headings, links, regions listed

**VoiceOver Steps:**
1. Open Dashboard with VoiceOver (Cmd + F5)
2. Press VO + U (Rotor)
3. Verify landmarks, headings present

**Expected Announcements:**
- "Dashboard sections, tab list"
- "Summary, tab, selected"
- "Charting, tab"
- "New Charts, tab"
- Main content regions identified
- Chart containers as images

**Pass Criteria:**
- [ ] Tab list announced
- [ ] Tabs have correct roles
- [ ] Regions properly labeled
- [ ] Landmarks present

### Test 2: Tab Navigation Announcement

**Objective:** Verify tab switching is announced

**Steps:**
1. Focus on Summary tab
2. Press Right Arrow
3. Listen to announcement

**Expected Announcements:**
- "Charting, tab, 2 of 3"
- "Tab panel" (when panel gets focus)

**Pass Criteria:**
- [ ] Tab role announced
- [ ] Tab position announced (1 of 3, 2 of 3, etc.)
- [ ] Selection state announced
- [ ] Panel associated with tab

### Test 3: Chart Announcements

**Objective:** Verify charts are properly announced

**Steps:**
1. Navigate to Charting tab
2. Tab through charts
3. Listen to announcements

**Expected Announcements:**
For Bar Chart:
- "[Chart Title] bar chart, image"
- "Interactive bar chart"

For Gauge:
- "[Gauge Title] showing [X] percent, image"
- "Interactive gauge indicator"

**Pass Criteria:**
- [ ] Chart type announced
- [ ] Chart title announced
- [ ] Chart data summary announced
- [ ] Interactive nature indicated

### Test 4: Button Announcements

**Objective:** Verify buttons are properly labeled

**Steps:**
1. Tab to each button
2. Listen to announcement

**Expected Announcements:**
- "Refresh [Chart Name], button"
- "Remove [Chart Name], button"
- "Refresh Queries, button"
- "Add Chart, button"

**Pass Criteria:**
- [ ] Button role announced
- [ ] Button purpose clear
- [ ] Action described
- [ ] Context provided

### Test 5: Dynamic Content Announcements

**Objective:** Verify aria-live regions announce updates

**Steps:**
1. Navigate to New Charts tab
2. Click "Refresh" button
3. Listen for announcement

**Expected Announcements:**
- "Loading..." (when loading starts)
- "Refreshing chart data" (when refresh initiated)
- "[Chart Name] data loaded successfully" (when complete)
- Error messages (if errors occur)

**Pass Criteria:**
- [ ] Loading states announced
- [ ] Updates announced automatically
- [ ] Error messages announced
- [ ] Success confirmations announced

### Test 6: Forms and Inputs

**Objective:** Verify form elements properly labeled

**Steps:**
1. Navigate to forms (Add Chart modal, etc.)
2. Tab through form elements
3. Verify labels announced

**Expected Announcements:**
- "Chart Type, combo box" (dropdown)
- "Title, edit text" (text input)
- Current value announced

**Pass Criteria:**
- [ ] All inputs have labels
- [ ] Labels clearly associated
- [ ] Current values announced
- [ ] Required fields indicated

---

## Color Contrast Testing

### Automated Testing

**Tool:** Browser DevTools or WebAIM Contrast Checker

**Steps:**
1. Open DevTools (F12)
2. Go to Elements tab
3. Inspect text elements
4. Check Accessibility pane for contrast ratio

**Alternatively:** Use https://webaim.org/resources/contrastchecker/

### Elements to Test

#### Text Contrast (WCAG AA: 4.5:1 normal, 3:1 large)

| Element | Foreground | Background | Required Ratio | Expected Ratio |
|---------|-----------|------------|----------------|----------------|
| Primary Text | #212121 | #ffffff | 4.5:1 | ~16:1 ✓ |
| Secondary Text | #757575 | #ffffff | 4.5:1 | ~4.6:1 ✓ |
| Button Text | #ffffff | #1976d2 | 4.5:1 | ~5.3:1 ✓ |
| Tab Text | #333333 | #f5f5f5 | 4.5:1 | Check |
| Chart Labels | #757575 | #ffffff | 4.5:1 | ~4.6:1 ✓ |

#### Graphical Objects (WCAG AA: 3:1)

| Element | Color | Background | Required Ratio | Expected Ratio |
|---------|-------|------------|----------------|----------------|
| Chart Bars | Various | #ffffff | 3:1 | ≥3.8:1 ✓ |
| Gauge Ranges | Various | #ffffff | 3:1 | ≥3.8:1 ✓ |
| Chart Lines | #1976d2 | #ffffff | 3:1 | ~5.3:1 ✓ |
| Focus Indicators | #1976d2 | Various | 3:1 | Check |

### Manual Testing Procedure

**Steps:**
1. Take screenshot of element
2. Use Color Picker to get hex values
3. Enter values into WebAIM Contrast Checker
4. Verify ratio meets requirements
5. Document results

**Pass Criteria:**
- [ ] All text meets 4.5:1 (or 3:1 for large text)
- [ ] All UI components meet 3:1
- [ ] All graphical objects meet 3:1
- [ ] Focus indicators meet 3:1

---

## Focus Management Testing

### Test 1: Focus Visibility

**Objective:** Verify focus indicators are always visible

**Steps:**
1. Navigate with Tab key
2. Observe each focused element
3. Verify clear visual indicator

**Elements to Test:**
- Tabs (Summary, Charting, New Charts)
- Buttons (all action buttons)
- Links (if any)
- Form inputs
- Chart controls
- Grid cells

**Pass Criteria:**
- [ ] Focus indicators visible on all elements
- [ ] Indicators have sufficient contrast
- [ ] Indicators are at least 2px wide
- [ ] Indicators don't obscure content

### Test 2: Focus Order

**Objective:** Verify focus moves in logical order

**Steps:**
1. Press Tab repeatedly
2. Document focus order
3. Verify matches visual layout

**Expected Order:**
1. Skip link (if present)
2. Summary tab
3. Charting tab
4. New Charts tab
5. Tab panel content (top to bottom, left to right)
6. Charts in grid order
7. Modals (when open)

**Pass Criteria:**
- [ ] Order is logical
- [ ] Matches visual flow
- [ ] No unexpected jumps
- [ ] Hidden elements skipped

### Test 3: Focus Trapping (Modals)

**Objective:** Verify focus stays within modal when open

**Steps:**
1. Open a modal dialog
2. Press Tab repeatedly
3. Verify focus cycles within modal
4. Close modal
5. Verify focus returns to trigger

**Pass Criteria:**
- [ ] Focus trapped in modal
- [ ] Tab cycles through modal elements
- [ ] Escape closes modal
- [ ] Focus returns to trigger

### Test 4: Focus on Content Update

**Objective:** Verify focus managed appropriately when content updates

**Steps:**
1. Trigger content update (refresh chart)
2. Observe focus behavior

**Expected Behavior:**
- Focus remains on trigger element (button)
- OR moves to updated content (if appropriate)
- Screen reader announces update

**Pass Criteria:**
- [ ] Focus doesn't get lost
- [ ] User can continue navigation
- [ ] Updates announced

---

## ARIA Attributes Validation

### Automated Validation

**Tool:** axe DevTools or W3C Markup Validator

**axe DevTools Steps:**
1. Scan page
2. Review ARIA-specific rules
3. Check for invalid ARIA usage

**Expected Checks:**
- ARIA roles used correctly
- Required ARIA attributes present
- ARIA values valid
- No conflicting ARIA

### Manual Validation

#### Tab Navigation ARIA

**Inspect Elements:**
```html
<ul role="tablist" aria-label="Dashboard sections">
  <li role="presentation">
    <a role="tab"
       aria-selected="true"
       aria-controls="dashboardSummary"
       tabindex="0">
      Summary
    </a>
  </li>
</ul>

<div id="dashboardSummary"
     role="tabpanel"
     aria-labelledby="dashboardSummaryLink"
     tabindex="0">
  ...
</div>
```

**Verify:**
- [ ] ul has role="tablist"
- [ ] ul has aria-label
- [ ] Each tab has role="tab"
- [ ] One tab has aria-selected="true"
- [ ] Active tab has tabindex="0"
- [ ] Inactive tabs have tabindex="-1"
- [ ] Each tab has aria-controls
- [ ] Tab panels have role="tabpanel"
- [ ] Tab panels have aria-labelledby

#### Chart ARIA

**Inspect Elements:**
```html
<div role="img"
     aria-label="Performance Overview bar chart">
  <dx-chart
    aria-label="Performance Overview interactive bar chart">
  </dx-chart>
</div>
```

**Verify:**
- [ ] Chart containers have role="img"
- [ ] Containers have descriptive aria-label
- [ ] Charts have aria-label
- [ ] Labels describe chart type and content

#### Button ARIA

**Inspect Elements:**
```html
<a role="button"
   tabindex="0"
   aria-label="Refresh Performance Overview chart">
  <icon aria-hidden="true" class="fa fa-refresh"></icon>
</a>
```

**Verify:**
- [ ] Links used as buttons have role="button"
- [ ] Buttons have descriptive aria-label
- [ ] Icons have aria-hidden="true"
- [ ] Purpose is clear from label

#### aria-live Regions

**Inspect Elements:**
```html
<div role="status"
     aria-live="polite"
     aria-atomic="true">
  Loading...
</div>

<div role="alert"
     aria-live="assertive">
  Error message
</div>
```

**Verify:**
- [ ] Loading indicators have role="status"
- [ ] Status uses aria-live="polite"
- [ ] Errors have role="alert"
- [ ] Errors use aria-live="assertive"
- [ ] aria-atomic used appropriately

---

## Testing Checklist

### Pre-Testing Setup

- [ ] Ensure latest code deployed
- [ ] Clear browser cache
- [ ] Test in multiple browsers (Chrome, Firefox, Edge, Safari)
- [ ] Test with browser zoom at 100%, 150%, 200%
- [ ] Test with different screen resolutions

### Automated Testing

- [ ] Run axe DevTools on all tabs
- [ ] Run WAVE on all tabs
- [ ] Run Lighthouse accessibility audit
- [ ] Document all findings
- [ ] Create issues for violations

### Keyboard Navigation Testing

- [ ] Tab navigation test
- [ ] Arrow key navigation test
- [ ] Enter/Space activation test
- [ ] Escape key test
- [ ] Focus visibility test
- [ ] Focus order test
- [ ] Focus trap test

### Screen Reader Testing

- [ ] Page structure test (NVDA/VoiceOver)
- [ ] Tab navigation announcement test
- [ ] Chart announcement test
- [ ] Button announcement test
- [ ] Dynamic content announcement test
- [ ] Form announcement test

### Color Contrast Testing

- [ ] Primary text contrast
- [ ] Secondary text contrast
- [ ] Button text contrast
- [ ] Chart color contrast
- [ ] Focus indicator contrast
- [ ] UI component contrast

### ARIA Validation

- [ ] Tab list ARIA attributes
- [ ] Tab panel ARIA attributes
- [ ] Chart ARIA attributes
- [ ] Button ARIA attributes
- [ ] aria-live regions
- [ ] No ARIA errors in axe DevTools

### Cross-Browser Testing

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Edge (latest)
- [ ] Safari (latest, macOS)

### Cross-Platform Testing

- [ ] Windows 10/11
- [ ] macOS (latest)
- [ ] Linux (optional)

### Assistive Technology Testing

- [ ] NVDA (Windows)
- [ ] JAWS (Windows, if available)
- [ ] VoiceOver (macOS)
- [ ] Orca (Linux, if applicable)

### Mobile Testing (if applicable)

- [ ] iOS VoiceOver
- [ ] Android TalkBack
- [ ] Touch navigation
- [ ] Pinch zoom

---

## Known Issues and Limitations

### Known Issues

**Issue 1: DevExtreme Chart Native ARIA**
- **Description:** DevExtreme charts may have their own ARIA implementation that conflicts
- **Impact:** Minor
- **Workaround:** Added container-level ARIA to supplement
- **Status:** Documented, acceptable

**Issue 2: Grid/Table ARIA**
- **Description:** Kendo Grid may implement its own ARIA roles
- **Impact:** Low
- **Workaround:** Trust Kendo's implementation
- **Status:** Documented, acceptable

### Limitations

1. **Browser Support:**
   - Focus-visible CSS not supported in older browsers
   - Fallback to :focus provided

2. **Screen Reader Variations:**
   - Different screen readers may announce slightly differently
   - Testing done with NVDA and VoiceOver
   - JAWS testing recommended but not required

3. **Dynamic Content:**
   - Chart animations may affect screen reader announcements
   - Animations can be disabled via WCAG animation setting

4. **Third-Party Components:**
   - DevExtreme charts have their own accessibility features
   - Kendo Grid has built-in ARIA support
   - Both assumed to be WCAG compliant

### Acceptable Warnings

These warnings from automated tools are acceptable:

1. **"Redundant aria-label"** - If both container and chart have labels
2. **"Region without heading"** - For tab panels (heading is the tab itself)
3. **"Nested interactive elements"** - For charts with drill-down (handled programmatically)

---

## Testing Report Template

### Test Session Information

- **Date:** [Date]
- **Tester:** [Name]
- **Browser:** [Browser + Version]
- **OS:** [Operating System]
- **Screen Reader:** [SR + Version, if applicable]

### Test Results Summary

| Test Category | Pass | Fail | N/A | Notes |
|---------------|------|------|-----|-------|
| Automated (axe) |  |  |  |  |
| Automated (WAVE) |  |  |  |  |
| Automated (Lighthouse) |  |  |  |  |
| Keyboard Navigation |  |  |  |  |
| Screen Reader |  |  |  |  |
| Color Contrast |  |  |  |  |
| Focus Management |  |  |  |  |
| ARIA Validation |  |  |  |  |

### Issues Found

#### Issue #1
- **Severity:** [Critical/Serious/Moderate/Minor]
- **WCAG Criterion:** [e.g., 1.4.3 Contrast Minimum]
- **Description:** [Detailed description]
- **Steps to Reproduce:** [Steps]
- **Expected Result:** [Expected]
- **Actual Result:** [Actual]
- **Screenshot:** [Link]
- **Recommendation:** [Fix recommendation]

### Overall Assessment

- **WCAG 2.1 Level AA Compliance:** [Pass/Fail]
- **Critical Issues:** [Count]
- **Serious Issues:** [Count]
- **Recommendation:** [Approve/Reject/Retest after fixes]

### Sign-Off

- **Tested By:** [Name]
- **Date:** [Date]
- **Signature:** [Signature]

---

## Additional Resources

### WCAG Guidelines
- https://www.w3.org/WAI/WCAG21/quickref/

### ARIA Authoring Practices
- https://www.w3.org/WAI/ARIA/apg/

### Testing Tools
- axe DevTools: https://www.deque.com/axe/devtools/
- WAVE: https://wave.webaim.org/
- NVDA: https://www.nvaccess.org/
- Color Contrast Checker: https://webaim.org/resources/contrastchecker/

### Screen Reader Guides
- NVDA User Guide: https://www.nvaccess.org/files/nvda/documentation/userGuide.html
- VoiceOver User Guide: https://support.apple.com/guide/voiceover/welcome/mac

---

**Document Version:** 1.0.0
**Last Updated:** 2025-10-28
**Maintained By:** Agent 8 - Accessibility and WCAG Compliance Specialist
