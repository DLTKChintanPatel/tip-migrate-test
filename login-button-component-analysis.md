# Login Button Component Analysis

## Executive Summary
Successfully located and analyzed the login button components within the TIPQA Angular application. Found multiple login buttons across different application entry points with consistent styling approach.

## Component Locations

### 1. Main TIPQA Login Page
- **File**: `./code/client/src/sm_client/login.html:135`
- **HTML**: `<button class="btn login-button" type="button" id="login" name="login">Login</button>`
- **CSS Class**: `login-button`
- **Framework**: Traditional HTML/jQuery (not Angular component)

### 2. TIPSFE Login Page  
- **File**: `./code/client/src/sm_client/sfe/login.html:118`
- **HTML**: `<button class="btn login-button" type="button" id="login" name="login">Login</button>`
- **CSS Class**: `login-button`
- **Framework**: Traditional HTML/jQuery (not Angular component)

### 3. Angular App Header Login Buttons
- **File**: `./code/client/src/sm_client/app/app.html:139,142`
- **HTML**: 
  - `<button id='appButton1' class="btn btn-primary btn-md" type="button" name="button" (click)="loginButtonClick()">{{vari?.[0]?.LOGIN_AS_NEW_USER}}</button>`
  - `<button id='appButton2' class="btn btn-primary btn-md" type="button" name="button" (click)="loginButtonClick()">Login As New User</button>`
- **CSS Classes**: `btn btn-primary btn-md`
- **Framework**: Angular component with click handlers

## Current Styling Implementation

### Primary Login Buttons (Main/SFE Pages)
**CSS Class**: `.login-button`
**Location**: `./code/client/src/sm_client/assets/login/css/style.css:48-55`

```css
.login-button {
    width: 20%;
    float: right;
    margin-top: 30px;
    border-radius: 50px !important;
    color: #245871;
    font-weight: 600;
}
```

**Current Color**: `#245871` (dark blue-gray)
**Background**: Uses Bootstrap's default button background (likely white/light)

### Secondary Login Buttons (App Header)
**CSS Classes**: `btn btn-primary btn-md`
**Current Colors** (from bootstrap.css:3213-3217):
```css
.btn-primary {
  color: #fff;
  background-color: #337ab7;
  border-color: #2e6da4;
}
```

**Current Background**: `#337ab7` (blue)
**Text Color**: `#fff` (white)
**Border**: `#2e6da4` (darker blue)

## Theme and Dependencies

### CSS Framework
- **Bootstrap 3.3.7** (Metronic theme template)
- Custom overlay styles in `/assets/login/css/style.css`
- DevExtreme theme integration

### Font Dependencies
- **Roboto** and **Roboto Slab** fonts loaded via @font-face
- Font-weight: 600 for login button

### Color Scheme Analysis
- **Primary Brand Colors**: 
  - `#2C90BA` (accent blue - used in underlines)
  - `#245871` (current login button text color)
  - `#001930` to `#04325B` (gradient background)
- **Bootstrap Primary**: `#337ab7` (standard blue)

## Implementation Approach for Red Color Change

### Target: Change Login Button Color to Red

#### Option 1: Modify `.login-button` class (Recommended)
**File to modify**: `./code/client/src/sm_client/assets/login/css/style.css:48-55`

**Current**:
```css
.login-button {
    width: 20%;
    float: right;
    margin-top: 30px;
    border-radius: 50px !important;
    color: #245871;
    font-weight: 600;
}
```

**Proposed Change**:
```css
.login-button {
    width: 20%;
    float: right;
    margin-top: 30px;
    border-radius: 50px !important;
    color: #ffffff; /* White text for visibility */
    background-color: #dc3545; /* Bootstrap danger red */
    border-color: #dc3545;
    font-weight: 600;
}
```

#### Option 2: Override Bootstrap primary for app header buttons
**Additional CSS needed** for `btn-primary` buttons:
```css
#appButton1, #appButton2 {
    background-color: #dc3545 !important;
    border-color: #dc3545 !important;
}
```

## Files Requiring Modification

1. **Primary Target**: `./code/client/src/sm_client/assets/login/css/style.css`
   - Modify `.login-button` class
   - Add hover states if needed

2. **Secondary Target** (if app header buttons need to match): 
   - Same file, add specific overrides for `#appButton1` and `#appButton2`

## Testing Considerations

### Pages to Test
1. Main login page: `./code/client/src/sm_client/login.html`
2. SFE login page: `./code/client/src/sm_client/sfe/login.html` 
3. App header (when logged out): `./code/client/src/sm_client/app/app.html`

### Browser Compatibility
- Ensure red color displays consistently across browsers
- Test hover/focus states
- Verify accessibility (contrast ratio)

## Accessibility Notes
- Current color `#245871` on light background may have good contrast
- Red `#dc3545` on white background: contrast ratio ~5.7:1 (meets WCAG AA)
- Consider adding hover/focus state indicators

## Architecture Compliance
- Changes align with existing CSS methodology
- Uses established Bootstrap color conventions  
- Maintains existing component structure
- No breaking changes to functionality