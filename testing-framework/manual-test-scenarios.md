# Manual Test Scenarios - Green Login Button

## Overview
Manual testing checklist to complement automated testing for comprehensive validation of green login button implementation across all TIP QA applications.

## Pre-Test Setup

### Environment Requirements
- [ ] TIP QA application running on localhost:8080
- [ ] Test user accounts available
- [ ] Multiple browsers installed (Chrome, Firefox, Safari, Edge)
- [ ] Mobile devices or browser developer tools available
- [ ] Screen reader software (optional but recommended)

### Test Data
- **Valid Credentials**: test_user / test_password
- **Invalid Credentials**: invalid_user / wrong_password  
- **SQL Injection**: admin'; DROP TABLE users; --
- **Special Characters**: tëst@üser / pàssw0rd!

---

## Test Suite 1: Visual Verification

### TC1.1 - Green Color Implementation
**Objective**: Verify green color is correctly applied to login buttons

#### Main Login Page (`/views/login.html`)
- [ ] Navigate to main login page
- [ ] **Expected**: Login button displays with green color theme
- [ ] **Verify**: Button background OR text color contains green
- [ ] **Check**: Color appears as intended green shade (not blue/red)
- [ ] Take screenshot for documentation

#### SFE Login Page (`/views/sfe/login.html`)  
- [ ] Navigate to SFE login page
- [ ] **Expected**: Login button displays with green color theme
- [ ] **Verify**: Button background OR text color contains green
- [ ] **Check**: Color consistency with main login page
- [ ] Take screenshot for documentation

#### Product SFE Login (`/sfe/login.html`)
- [ ] Navigate to product SFE login page
- [ ] **Expected**: Sign In button displays with green color theme
- [ ] **Verify**: Button background OR text color contains green
- [ ] **Check**: Color consistency across all login pages
- [ ] Take screenshot for documentation

**Pass Criteria**: All login buttons display green color theme consistently

---

### TC1.2 - Button State Verification
**Objective**: Verify green theme is maintained across all button states

#### For Each Login Page:
**Normal State**
- [ ] Button displays green color
- [ ] Text is clearly readable
- [ ] Border/styling consistent with design

**Hover State**
- [ ] Hover over login button
- [ ] **Expected**: Button changes appearance (darker green, highlight, etc.)
- [ ] **Verify**: Green theme is maintained
- [ ] **Check**: Visual feedback is clear and appropriate

**Focus State** 
- [ ] Tab to login button (keyboard navigation)
- [ ] **Expected**: Button shows focus indicator
- [ ] **Verify**: Focus indicator uses green theme or is clearly visible
- [ ] **Check**: Outline/shadow/border indicates focus

**Active State**
- [ ] Click and hold login button
- [ ] **Expected**: Button shows pressed/active state
- [ ] **Verify**: Green theme maintained in active state
- [ ] Release click

**Pass Criteria**: Green theme is maintained and enhanced across all button states

---

## Test Suite 2: Cross-Browser Compatibility

### TC2.1 - Chrome Browser Testing
- [ ] Open Chrome browser
- [ ] Test all three login pages
- [ ] **Verify**: Green button renders correctly
- [ ] **Check**: All button states work properly
- [ ] **Test**: Login functionality works
- [ ] Note any rendering differences

### TC2.2 - Firefox Browser Testing
- [ ] Open Firefox browser
- [ ] Test all three login pages
- [ ] **Verify**: Green button renders correctly
- [ ] **Check**: All button states work properly
- [ ] **Test**: Login functionality works
- [ ] Compare with Chrome rendering

### TC2.3 - Safari Browser Testing (macOS)
- [ ] Open Safari browser
- [ ] Test all three login pages
- [ ] **Verify**: Green button renders correctly
- [ ] **Check**: All button states work properly
- [ ] **Test**: Login functionality works
- [ ] Note any WebKit-specific differences

### TC2.4 - Edge Browser Testing
- [ ] Open Edge browser
- [ ] Test all three login pages
- [ ] **Verify**: Green button renders correctly
- [ ] **Check**: All button states work properly
- [ ] **Test**: Login functionality works
- [ ] Compare with other Chromium-based browsers

**Pass Criteria**: Consistent green button appearance and functionality across all browsers

---

## Test Suite 3: Device Responsiveness

### TC3.1 - Desktop Testing
**Large Desktop (1920x1080+)**
- [ ] Open browser at full screen
- [ ] Test all login pages
- [ ] **Verify**: Button proportions are appropriate
- [ ] **Check**: Green color is clearly visible
- [ ] **Test**: Click functionality works

**Standard Desktop (1366x768)**
- [ ] Resize browser window to 1366x768
- [ ] Test all login pages
- [ ] **Verify**: Layout adapts appropriately
- [ ] **Check**: Button remains accessible and visible

### TC3.2 - Tablet Testing
**iPad Portrait (768x1024)**
- [ ] Use browser developer tools or real iPad
- [ ] Set viewport to 768x1024
- [ ] Test all login pages
- [ ] **Verify**: Button is touch-friendly (adequate size)
- [ ] **Check**: Green color renders correctly on tablet
- [ ] **Test**: Touch interactions work properly

**iPad Landscape (1024x768)**
- [ ] Rotate to landscape or set viewport to 1024x768
- [ ] Test all login pages
- [ ] **Verify**: Layout adjusts appropriately
- [ ] **Check**: Button positioning is optimal

### TC3.3 - Mobile Testing
**iPhone (375x667)**
- [ ] Use browser developer tools or real iPhone
- [ ] Set viewport to iPhone dimensions
- [ ] Test all login pages
- [ ] **Verify**: Button is minimum 44x44px (touch target)
- [ ] **Check**: Green color is visible on mobile screen
- [ ] **Test**: Tap functionality works
- [ ] **Verify**: No horizontal scrolling required

**Android (360x640)**
- [ ] Set viewport to Android dimensions
- [ ] Test all login pages
- [ ] **Verify**: Consistent behavior with iPhone
- [ ] **Check**: Button accessibility on smaller screens

**Pass Criteria**: Green button is accessible and functional on all device sizes

---

## Test Suite 4: Accessibility Testing

### TC4.1 - Color Contrast Verification
**Manual Contrast Check**
- [ ] Use color picker to identify exact green color value
- [ ] Use WebAIM Contrast Checker (https://webaim.org/resources/contrastchecker/)
- [ ] Test green color against white background
- [ ] Test green color against dark background (if applicable)
- [ ] **Verify**: Contrast ratio meets WCAG AA (4.5:1 minimum)
- [ ] **Check**: Large text meets WCAG AA (3:1 minimum)

### TC4.2 - Color Blindness Testing
**Protanopia (Red-blind) Simulation**
- [ ] Use browser extension (Colorblinding, Stark)
- [ ] Apply red-blind filter
- [ ] **Verify**: Green button is still distinguishable
- [ ] **Check**: Button function is clear without relying solely on color

**Deuteranopia (Green-blind) Simulation**
- [ ] Apply green-blind filter
- [ ] **Verify**: Button is still identifiable
- [ ] **Check**: Text/labels provide sufficient context

**Tritanopia (Blue-blind) Simulation**
- [ ] Apply blue-blind filter
- [ ] **Verify**: Green button remains distinguishable

**Grayscale Testing**
- [ ] View pages in grayscale/no color
- [ ] **Verify**: Button is still identifiable by shape, position, text
- [ ] **Check**: Functionality doesn't depend solely on color

### TC4.3 - Keyboard Navigation Testing
**Tab Order Verification**
- [ ] Start at top of page
- [ ] Press Tab repeatedly to navigate through page
- [ ] **Verify**: Login button is reachable via keyboard
- [ ] **Check**: Focus indicator is clearly visible
- [ ] **Test**: Focus indicator uses green theme appropriately

**Enter Key Functionality**
- [ ] Tab to login button
- [ ] Press Enter key
- [ ] **Verify**: Same action as clicking button
- [ ] **Check**: Form submission or validation occurs

**Space Bar Functionality**
- [ ] Tab to login button
- [ ] Press Space bar
- [ ] **Verify**: Button activation works (if applicable)

### TC4.4 - Screen Reader Testing (Optional)
**NVDA/JAWS/VoiceOver Testing**
- [ ] Enable screen reader
- [ ] Navigate to login button
- [ ] **Verify**: Button is announced properly
- [ ] **Check**: Button purpose is clear from announcement
- [ ] **Test**: Button can be activated via screen reader

**Pass Criteria**: All accessibility standards are met with green button implementation

---

## Test Suite 5: Functional Regression Testing

### TC5.1 - Login Functionality Verification
**Valid Login Test**
- [ ] Enter valid username and password
- [ ] Click green login button
- [ ] **Verify**: Login succeeds as before
- [ ] **Check**: Redirect to appropriate page occurs
- [ ] **Test**: Session is established correctly

**Invalid Login Test**
- [ ] Enter invalid credentials
- [ ] Click green login button
- [ ] **Verify**: Error message displays appropriately
- [ ] **Check**: Error styling doesn't conflict with green theme
- [ ] **Test**: User can retry login

**Empty Fields Test**
- [ ] Leave username/password empty
- [ ] Click green login button
- [ ] **Verify**: Validation messages appear
- [ ] **Check**: Button state during validation
- [ ] **Test**: Form validation works correctly

### TC5.2 - Form Validation Testing
**Client-Side Validation**
- [ ] Test various invalid input scenarios
- [ ] **Verify**: Green button behavior during validation
- [ ] **Check**: Error states don't interfere with button styling

**Server-Side Validation**
- [ ] Test network timeout scenarios
- [ ] **Verify**: Button shows loading state (if applicable)
- [ ] **Check**: Green theme maintained during async operations

### TC5.3 - Integration Points Testing
**DMViewer Link** (if present)
- [ ] Click DMViewer link
- [ ] **Verify**: Navigation works correctly
- [ ] **Check**: No interference with green button functionality

**Header Buttons** (if present)
- [ ] Test Deltek.com, Blog, Contact, Customer Care links
- [ ] **Verify**: Links function correctly
- [ ] **Check**: No styling conflicts with green login button

**Pass Criteria**: All existing functionality preserved with green button implementation

---

## Test Suite 6: User Experience Testing

### TC6.1 - Button Discoverability
**Visual Hierarchy**
- [ ] Load each login page
- [ ] **Assess**: Is the green login button the most prominent action?
- [ ] **Check**: Does green color guide user attention appropriately?
- [ ] **Verify**: Button placement follows expected patterns

**First-Time User Experience**
- [ ] Simulate first-time user behavior
- [ ] **Assess**: Is login button immediately recognizable?
- [ ] **Check**: Does green color aid in button identification?

### TC6.2 - Brand Consistency
**TIP QA Branding**
- [ ] Compare green color with TIP QA brand guidelines
- [ ] **Verify**: Green complements existing color scheme
- [ ] **Check**: No conflicts with corporate branding

**Cross-Page Consistency**
- [ ] Compare all three login pages
- [ ] **Verify**: Green implementation is consistent
- [ ] **Check**: User experience is unified across pages

### TC6.3 - Error Recovery
**Error Scenarios**
- [ ] Trigger various error conditions
- [ ] **Verify**: Green button remains functional
- [ ] **Check**: Error messages don't obscure button
- [ ] **Test**: User can easily retry after errors

**Pass Criteria**: Green button enhances rather than hinders user experience

---

## Test Results Documentation

### For Each Test Case:
- [ ] **Status**: Pass/Fail/Partial
- [ ] **Browser**: Chrome/Firefox/Safari/Edge
- [ ] **Device**: Desktop/Tablet/Mobile
- [ ] **Screenshot**: Visual evidence
- [ ] **Notes**: Any observations or issues
- [ ] **Severity**: Critical/High/Medium/Low (for failures)

### Test Summary Template:
```
Test Suite: [Suite Name]
Date: [YYYY-MM-DD]
Tester: [Name]
Environment: [Browser/Device]

Results:
- Total Test Cases: [X]
- Passed: [X]
- Failed: [X]
- Partial: [X]

Critical Issues:
- [Issue description]

Recommendations:
- [Recommendation]
```

### Pass/Fail Criteria
**PASS**: All test cases pass, green button implementation is successful
**FAIL**: Critical issues found that prevent green button deployment
**PARTIAL**: Minor issues that can be addressed post-deployment

---

## Test Execution Guidelines

### Before Testing:
1. Ensure all environments are set up correctly
2. Clear browser cache and cookies
3. Verify TIP QA application is running properly
4. Prepare test data and user accounts

### During Testing:
1. Execute tests in the order specified
2. Document all observations, not just failures
3. Take screenshots for visual verification
4. Note any unexpected behavior

### After Testing:
1. Compile all test results
2. Categorize issues by severity
3. Create detailed bug reports for failures
4. Provide recommendations for deployment

---

*Manual Test Scenarios Version: 1.0*  
*Created: 2025-07-29*  
*Agent: Testing & Validation Agent (Agent 3)*