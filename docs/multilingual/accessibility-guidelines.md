# NC Lock Management Documentation Accessibility Guidelines

## Overview

This document establishes comprehensive accessibility guidelines for the NC Lock Management documentation ecosystem, ensuring compliance with WCAG 2.1 AA standards and providing inclusive access for users with diverse abilities and needs.

## Accessibility Standards and Compliance

### WCAG 2.1 Compliance Matrix

#### Level A Requirements (Must Have)

| Guideline | Requirement | Implementation | Verification |
|-----------|-------------|----------------|--------------|
| 1.1.1 | Non-text Content | Alt text for all images, diagrams, and icons | Automated testing + manual review |
| 1.2.1 | Audio-only/Video-only | Text alternatives for multimedia content | Content audit |
| 1.3.1 | Info and Relationships | Proper heading structure, semantic markup | HTML validation |
| 1.3.2 | Meaningful Sequence | Logical reading order | Screen reader testing |
| 1.4.1 | Use of Color | Information not conveyed by color alone | Color contrast testing |
| 2.1.1 | Keyboard | All functionality accessible via keyboard | Keyboard navigation testing |
| 2.2.1 | Timing Adjustable | User control over time limits | Feature testing |
| 2.4.1 | Bypass Blocks | Skip links and navigation aids | Screen reader testing |
| 3.1.1 | Language of Page | HTML lang attribute specified | Code review |
| 4.1.1 | Parsing | Valid HTML markup | HTML validation |

#### Level AA Requirements (Should Have)

| Guideline | Requirement | Implementation | Verification |
|-----------|-------------|----------------|--------------|
| 1.2.4 | Captions (Live) | Live captions for video training | Video accessibility testing |
| 1.2.5 | Audio Description | Descriptive audio for visual content | Content review |
| 1.4.3 | Contrast (Minimum) | 4.5:1 contrast ratio for normal text | Automated contrast testing |
| 1.4.4 | Resize Text | Text scalable to 200% without loss | Zoom testing |
| 1.4.5 | Images of Text | Avoid text in images when possible | Content audit |
| 2.4.5 | Multiple Ways | Multiple navigation methods | Usability testing |
| 2.4.6 | Headings and Labels | Descriptive headings and labels | Content review |
| 2.4.7 | Focus Visible | Visible keyboard focus indicators | Visual testing |
| 3.1.2 | Language of Parts | Language changes marked up | Code review |
| 3.2.3 | Consistent Navigation | Consistent navigation order | Usability testing |

### Implementation Guidelines

#### Document Structure and Semantic Markup

```html
<!-- Proper document structure example -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NC Lock Management User Guide - Page Title</title>
    
    <!-- Skip to main content link -->
    <a href="#main-content" class="skip-link">Skip to main content</a>
</head>
<body>
    <header role="banner">
        <nav role="navigation" aria-label="Main navigation">
            <!-- Navigation menu -->
        </nav>
    </header>
    
    <main id="main-content" role="main">
        <h1>Page Title</h1>
        
        <section aria-labelledby="section-1-heading">
            <h2 id="section-1-heading">Section Title</h2>
            <!-- Section content -->
        </section>
    </main>
    
    <aside role="complementary" aria-label="Related information">
        <!-- Sidebar content -->
    </aside>
    
    <footer role="contentinfo">
        <!-- Footer content -->
    </footer>
</body>
</html>
```

#### Accessible Heading Structure

```markdown
# Main Page Title (H1 - Only one per page)

## Major Section (H2)

### Subsection (H3)

#### Sub-subsection (H4)

##### Detailed Point (H5)

###### Fine Detail (H6 - use sparingly)

Example Proper Hierarchy:
# NC Lock Management User Guide
## Getting Started
### Understanding Lock Indicators
#### Green Lock Status
##### When You Have Edit Access
#### Red Lock Status  
##### When Others Are Editing
## Handling Conflicts
### Simple Conflicts
### Complex Conflicts
```

#### Alternative Text Guidelines

```html
<!-- Informative images -->
<img src="green-lock-icon.png" 
     alt="Green lock icon indicating you have edit access to the record">

<!-- Decorative images -->
<img src="decorative-border.png" 
     alt="" 
     role="presentation">

<!-- Complex diagrams -->
<img src="system-architecture.png" 
     alt="System architecture diagram showing client devices connecting through load balancer to WebSocket servers"
     longdesc="architecture-description.html">

<!-- Interactive elements -->
<button type="button" 
        aria-label="Close conflict resolution dialog">
    <img src="close-icon.png" alt="">
</button>
```

#### Color and Contrast Guidelines

```css
/* WCAG AA compliant color schemes */
:root {
    /* High contrast color palette */
    --primary-text: #212529;        /* 16.52:1 contrast on white */
    --secondary-text: #495057;      /* 7.41:1 contrast on white */
    --link-color: #0056b3;          /* 7.27:1 contrast on white */
    --link-hover: #003d82;          /* 10.47:1 contrast on white */
    
    /* Status indication colors with sufficient contrast */
    --success-green: #155724;       /* 7.84:1 contrast on white */
    --warning-orange: #856404;      /* 5.74:1 contrast on white */
    --error-red: #721c24;          /* 8.22:1 contrast on white */
    
    /* Background colors */
    --bg-primary: #ffffff;
    --bg-secondary: #f8f9fa;       /* 1.08:1 contrast with white */
    --bg-accent: #e9ecef;          /* 1.34:1 contrast with white */
}

/* Ensure focus is visible */
:focus {
    outline: 2px solid #0056b3;
    outline-offset: 2px;
}

/* Never rely on color alone */
.status-indicator {
    display: inline-flex;
    align-items: center;
}

.status-indicator::before {
    content: '';
    width: 12px;
    height: 12px;
    margin-right: 8px;
    border-radius: 50%;
}

.status-success::before {
    background-color: var(--success-green);
    content: '✓'; /* Add icon for non-color indication */
    color: white;
    font-size: 8px;
    text-align: center;
    line-height: 12px;
}

.status-warning::before {
    background-color: var(--warning-orange);
    content: '⚠';
    color: white;
    font-size: 8px;
    text-align: center;
    line-height: 12px;
}
```

## Screen Reader Compatibility

### ARIA Labels and Descriptions

```html
<!-- Interactive training modules -->
<div class="training-module" 
     role="application" 
     aria-label="Lock management interactive training">
    
    <!-- Live regions for dynamic content -->
    <div aria-live="polite" 
         aria-atomic="true" 
         class="feedback-region">
        <!-- Feedback messages appear here -->
    </div>
    
    <!-- Complex widgets -->
    <div class="lock-simulator" 
         role="group" 
         aria-labelledby="simulator-title"
         aria-describedby="simulator-instructions">
        
        <h3 id="simulator-title">Lock Conflict Simulator</h3>
        <p id="simulator-instructions">
            Practice resolving lock conflicts in a safe environment. 
            Use Tab to navigate between records and Enter to select actions.
        </p>
        
        <!-- Simulated records -->
        <div class="record-list" role="list" aria-label="NC Records">
            <div class="record-item" 
                 role="listitem" 
                 tabindex="0"
                 aria-describedby="record-123-details">
                
                <h4>NC-123</h4>
                <div id="record-123-details">
                    Status: Locked by Sarah Johnson since 2:30 PM. 
                    Phase: Discrepancy Analysis. 
                    Last updated: 15 minutes ago.
                </div>
                
                <div class="record-actions" role="group" aria-label="Available actions">
                    <button type="button" 
                            aria-describedby="action-wait-desc">
                        Wait for Release
                    </button>
                    <div id="action-wait-desc" class="sr-only">
                        Wait for Sarah to finish editing and release the lock
                    </div>
                    
                    <button type="button" 
                            aria-describedby="action-notify-desc">
                        Request Notification
                    </button>
                    <div id="action-notify-desc" class="sr-only">
                        Get notified when the record becomes available for editing
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
```

### Screen Reader Testing Scripts

```javascript
// Screen reader announcement helper
class ScreenReaderSupport {
    constructor() {
        this.announceRegion = this.createAnnounceRegion();
    }

    createAnnounceRegion() {
        const region = document.createElement('div');
        region.setAttribute('aria-live', 'polite');
        region.setAttribute('aria-atomic', 'true');
        region.className = 'sr-only';
        region.id = 'screen-reader-announcements';
        document.body.appendChild(region);
        return region;
    }

    announce(message, priority = 'polite') {
        const region = document.getElementById('screen-reader-announcements');
        region.setAttribute('aria-live', priority);
        
        // Clear previous content
        region.textContent = '';
        
        // Add new announcement after a brief delay
        setTimeout(() => {
            region.textContent = message;
        }, 100);
        
        // Clear after announcement is likely read
        setTimeout(() => {
            region.textContent = '';
        }, 3000);
    }

    announcePageChange(newPageTitle, mainHeading) {
        this.announce(`Page changed to ${newPageTitle}. Main heading: ${mainHeading}`, 'assertive');
    }

    announceLockStatusChange(recordId, newStatus, details) {
        const statusMessages = {
            'acquired': `Lock acquired for ${recordId}. You now have editing access.`,
            'released': `Lock released for ${recordId}. Record is now available to others.`,
            'conflict': `Lock conflict for ${recordId}. ${details}`,
            'expired': `Your lock on ${recordId} has expired due to inactivity.`
        };
        
        this.announce(statusMessages[newStatus] || `Lock status changed for ${recordId}`, 'assertive');
    }

    announceFormValidation(errors) {
        if (errors.length === 0) {
            this.announce('Form validation passed. No errors found.');
        } else {
            const errorCount = errors.length;
            const message = `Form validation failed. ${errorCount} error${errorCount > 1 ? 's' : ''} found. Please review and correct the highlighted fields.`;
            this.announce(message, 'assertive');
        }
    }
}
```

## Keyboard Navigation Support

### Focus Management

```javascript
class KeyboardNavigation {
    constructor() {
        this.focusableSelectors = [
            'a[href]',
            'button:not([disabled])',
            'input:not([disabled])',
            'select:not([disabled])',
            'textarea:not([disabled])',
            '[tabindex]:not([tabindex="-1"])'
        ].join(', ');
        
        this.setupKeyboardHandlers();
    }

    setupKeyboardHandlers() {
        document.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'Tab':
                    this.handleTabNavigation(e);
                    break;
                case 'Escape':
                    this.handleEscapeKey(e);
                    break;
                case 'Enter':
                    this.handleEnterKey(e);
                    break;
                case ' ':
                    this.handleSpaceKey(e);
                    break;
                case 'ArrowUp':
                case 'ArrowDown':
                    this.handleArrowKeys(e);
                    break;
            }
        });
    }

    handleTabNavigation(e) {
        const focusableElements = Array.from(
            document.querySelectorAll(this.focusableSelectors)
        ).filter(el => this.isVisible(el));

        const currentIndex = focusableElements.indexOf(document.activeElement);
        
        if (e.shiftKey) {
            // Shift+Tab - move backward
            const nextIndex = currentIndex <= 0 ? 
                focusableElements.length - 1 : currentIndex - 1;
            focusableElements[nextIndex]?.focus();
        } else {
            // Tab - move forward
            const nextIndex = currentIndex >= focusableElements.length - 1 ? 
                0 : currentIndex + 1;
            focusableElements[nextIndex]?.focus();
        }
        
        e.preventDefault();
    }

    handleEscapeKey(e) {
        // Close open dialogs or return to parent context
        const openDialog = document.querySelector('[role="dialog"][aria-hidden="false"]');
        if (openDialog) {
            this.closeDialog(openDialog);
            e.preventDefault();
        }
    }

    handleEnterKey(e) {
        const target = e.target;
        
        // Handle button-like elements that aren't actual buttons
        if (target.getAttribute('role') === 'button') {
            target.click();
            e.preventDefault();
        }
        
        // Handle link-like elements
        if (target.getAttribute('role') === 'link') {
            target.click();
            e.preventDefault();
        }
    }

    // Create skip links for better navigation
    createSkipLinks() {
        const skipLinks = [
            { href: '#main-content', text: 'Skip to main content' },
            { href: '#navigation', text: 'Skip to navigation' },
            { href: '#search', text: 'Skip to search' }
        ];

        const skipContainer = document.createElement('div');
        skipContainer.className = 'skip-links';
        
        skipLinks.forEach(link => {
            const skipLink = document.createElement('a');
            skipLink.href = link.href;
            skipLink.textContent = link.text;
            skipLink.className = 'skip-link';
            skipContainer.appendChild(skipLink);
        });

        document.body.insertBefore(skipContainer, document.body.firstChild);
    }

    isVisible(element) {
        const style = window.getComputedStyle(element);
        return style.display !== 'none' && 
               style.visibility !== 'hidden' && 
               element.offsetHeight > 0;
    }
}
```

### Keyboard Shortcuts Documentation

```html
<!-- Keyboard shortcuts help -->
<div class="keyboard-shortcuts" role="region" aria-labelledby="shortcuts-title">
    <h3 id="shortcuts-title">Keyboard Shortcuts</h3>
    
    <table role="table" aria-describedby="shortcuts-description">
        <caption id="shortcuts-description">
            Available keyboard shortcuts for navigating the lock management system
        </caption>
        
        <thead>
            <tr>
                <th scope="col">Key Combination</th>
                <th scope="col">Action</th>
                <th scope="col">Context</th>
            </tr>
        </thead>
        
        <tbody>
            <tr>
                <th scope="row"><kbd>Tab</kbd></th>
                <td>Move to next interactive element</td>
                <td>Global</td>
            </tr>
            <tr>
                <th scope="row"><kbd>Shift + Tab</kbd></th>
                <td>Move to previous interactive element</td>
                <td>Global</td>
            </tr>
            <tr>
                <th scope="row"><kbd>Enter</kbd></th>
                <td>Activate button or link</td>
                <td>Focused element</td>
            </tr>
            <tr>
                <th scope="row"><kbd>Space</kbd></th>
                <td>Toggle checkbox or activate button</td>
                <td>Focused element</td>
            </tr>
            <tr>
                <th scope="row"><kbd>Escape</kbd></th>
                <td>Close dialog or cancel action</td>
                <td>Dialog or form</td>
            </tr>
            <tr>
                <th scope="row"><kbd>Ctrl + L</kbd></th>
                <td>Check lock status of current record</td>
                <td>Record view</td>
            </tr>
            <tr>
                <th scope="row"><kbd>Ctrl + R</kbd></th>
                <td>Refresh record data</td>
                <td>Record view</td>
            </tr>
            <tr>
                <th scope="row"><kbd>Ctrl + S</kbd></th>
                <td>Save current changes</td>
                <td>Edit mode</td>
            </tr>
        </tbody>
    </table>
</div>
```

## Visual Design Accessibility

### Typography and Readability

```css
/* Accessible typography */
body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 
                 'Helvetica Neue', Arial, sans-serif;
    font-size: 16px; /* Base size for scalability */
    line-height: 1.5; /* WCAG recommended minimum */
    letter-spacing: normal;
}

/* Heading sizes with proper hierarchy */
h1 {
    font-size: 2.5rem;
    line-height: 1.2;
    margin-bottom: 1rem;
}

h2 {
    font-size: 2rem;
    line-height: 1.3;
    margin-bottom: 0.875rem;
}

h3 {
    font-size: 1.5rem;
    line-height: 1.4;
    margin-bottom: 0.75rem;
}

/* Ensure text remains readable when zoomed to 200% */
@media (min-width: 1200px) {
    .container {
        max-width: 1140px;
        margin: 0 auto;
    }
}

/* Responsive text sizing */
@media (max-width: 768px) {
    body {
        font-size: 18px; /* Larger on mobile for readability */
    }
    
    h1 { font-size: 2rem; }
    h2 { font-size: 1.75rem; }
    h3 { font-size: 1.5rem; }
}

/* Prevent horizontal scrolling when text is enlarged */
* {
    max-width: 100%;
    word-wrap: break-word;
}

/* Ensure sufficient spacing for readability */
p, li, dd {
    margin-bottom: 1rem;
}

/* Make form elements more accessible */
label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
}

input, select, textarea {
    font-size: inherit;
    padding: 0.5rem;
    border: 2px solid #ced4da;
    border-radius: 4px;
}

input:focus, select:focus, textarea:focus {
    outline: 2px solid #0056b3;
    outline-offset: 2px;
    border-color: #0056b3;
}
```

### High Contrast Mode Support

```css
/* Support for Windows High Contrast Mode */
@media (prefers-contrast: high) {
    :root {
        --primary-text: CanvasText;
        --bg-primary: Canvas;
        --link-color: LinkText;
        --border-color: ButtonText;
    }
    
    .lock-indicator {
        border: 2px solid ButtonText;
    }
    
    .button-primary {
        background: ButtonFace;
        color: ButtonText;
        border: 2px solid ButtonText;
    }
}

/* Custom high contrast toggle */
.high-contrast {
    --primary-text: #ffffff;
    --bg-primary: #000000;
    --link-color: #ffff00;
    --success-green: #00ff00;
    --warning-orange: #ffaa00;
    --error-red: #ff0000;
}

.high-contrast .lock-indicator {
    border-width: 3px;
    font-weight: bold;
}

.high-contrast img:not([alt=""]) {
    filter: invert(1) hue-rotate(180deg);
}
```

## Assistive Technology Support

### Voice Recognition Software

```html
<!-- Voice-friendly interface elements -->
<div class="voice-navigation-aids">
    <!-- Clear, unique labels for voice commands -->
    <button type="button" 
            data-voice-command="lock status"
            aria-label="Check lock status for current record">
        Check Lock Status
    </button>
    
    <button type="button" 
            data-voice-command="release lock"
            aria-label="Release lock on current record">
        Release Lock
    </button>
    
    <button type="button" 
            data-voice-command="request notification"
            aria-label="Request notification when record becomes available">
        Request Notification
    </button>
</div>

<!-- Voice navigation hints -->
<div class="voice-hints" aria-describedby="voice-instructions">
    <h4 id="voice-instructions">Voice Command Examples:</h4>
    <ul>
        <li>"Click Check Lock Status" - Check the current lock status</li>
        <li>"Click Release Lock" - Release your lock on the record</li>
        <li>"Click Request Notification" - Set up availability notification</li>
    </ul>
</div>
```

### Switch Navigation Support

```javascript
class SwitchNavigation {
    constructor() {
        this.currentGroup = 0;
        this.currentItem = 0;
        this.navigationGroups = this.identifyNavigationGroups();
        this.setupSwitchListeners();
    }

    identifyNavigationGroups() {
        return [
            {
                name: 'Main Navigation',
                elements: document.querySelectorAll('nav[role="navigation"] a, nav[role="navigation"] button')
            },
            {
                name: 'Record Actions',
                elements: document.querySelectorAll('.record-actions button')
            },
            {
                name: 'Form Controls',
                elements: document.querySelectorAll('input, select, textarea, button[type="submit"]')
            }
        ];
    }

    setupSwitchListeners() {
        // Switch 1: Move between groups
        document.addEventListener('keydown', (e) => {
            if (e.key === 'F1') {
                this.nextGroup();
                e.preventDefault();
            }
        });

        // Switch 2: Move within group
        document.addEventListener('keydown', (e) => {
            if (e.key === 'F2') {
                this.nextItem();
                e.preventDefault();
            }
        });

        // Switch 3: Activate current item
        document.addEventListener('keydown', (e) => {
            if (e.key === 'F3') {
                this.activateCurrentItem();
                e.preventDefault();
            }
        });
    }

    nextGroup() {
        this.currentGroup = (this.currentGroup + 1) % this.navigationGroups.length;
        this.currentItem = 0;
        this.highlightCurrentItem();
        this.announceCurrentLocation();
    }

    nextItem() {
        const currentGroupElements = this.navigationGroups[this.currentGroup].elements;
        this.currentItem = (this.currentItem + 1) % currentGroupElements.length;
        this.highlightCurrentItem();
        this.announceCurrentLocation();
    }

    highlightCurrentItem() {
        // Remove previous highlights
        document.querySelectorAll('.switch-highlighted').forEach(el => {
            el.classList.remove('switch-highlighted');
        });

        // Highlight current item
        const currentElement = this.getCurrentElement();
        if (currentElement) {
            currentElement.classList.add('switch-highlighted');
            currentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    getCurrentElement() {
        const currentGroup = this.navigationGroups[this.currentGroup];
        return currentGroup.elements[this.currentItem];
    }

    announceCurrentLocation() {
        const currentGroup = this.navigationGroups[this.currentGroup];
        const currentElement = this.getCurrentElement();
        
        if (currentElement) {
            const announcement = `${currentGroup.name}, item ${this.currentItem + 1} of ${currentGroup.elements.length}: ${currentElement.textContent || currentElement.getAttribute('aria-label')}`;
            
            // Use screen reader support to announce
            if (window.screenReaderSupport) {
                window.screenReaderSupport.announce(announcement, 'assertive');
            }
        }
    }

    activateCurrentItem() {
        const currentElement = this.getCurrentElement();
        if (currentElement) {
            currentElement.click();
        }
    }
}
```

## Testing and Validation

### Automated Accessibility Testing

```javascript
// Accessibility testing integration
class AccessibilityTester {
    constructor() {
        this.testResults = [];
        this.setupAutomatedTests();
    }

    async runFullAccessibilityAudit() {
        const tests = [
            this.testColorContrast(),
            this.testHeadingStructure(),
            this.testAltText(),
            this.testKeyboardNavigation(),
            this.testARIALabels(),
            this.testFormLabels(),
            this.testFocusManagement()
        ];

        const results = await Promise.all(tests);
        this.generateAccessibilityReport(results);
        return results;
    }

    async testColorContrast() {
        const elements = document.querySelectorAll('*');
        const contrastIssues = [];

        for (let element of elements) {
            const style = window.getComputedStyle(element);
            const textColor = style.color;
            const bgColor = style.backgroundColor;
            
            if (textColor && bgColor) {
                const contrastRatio = this.calculateContrastRatio(textColor, bgColor);
                const fontSize = parseFloat(style.fontSize);
                const fontWeight = style.fontWeight;
                
                const requiredRatio = (fontSize >= 18 || (fontSize >= 14 && fontWeight >= 700)) ? 3 : 4.5;
                
                if (contrastRatio < requiredRatio) {
                    contrastIssues.push({
                        element: element.tagName + (element.className ? '.' + element.className : ''),
                        textColor,
                        bgColor,
                        contrastRatio: contrastRatio.toFixed(2),
                        requiredRatio,
                        severity: contrastRatio < 3 ? 'high' : 'medium'
                    });
                }
            }
        }

        return {
            test: 'Color Contrast',
            passed: contrastIssues.length === 0,
            issues: contrastIssues
        };
    }

    testHeadingStructure() {
        const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'));
        const issues = [];
        let previousLevel = 0;

        // Check for H1
        const h1Count = document.querySelectorAll('h1').length;
        if (h1Count === 0) {
            issues.push({ type: 'missing_h1', message: 'Page should have exactly one H1' });
        } else if (h1Count > 1) {
            issues.push({ type: 'multiple_h1', message: 'Page should have only one H1' });
        }

        // Check heading hierarchy
        headings.forEach((heading, index) => {
            const currentLevel = parseInt(heading.tagName.substring(1));
            
            if (index === 0 && currentLevel !== 1) {
                issues.push({
                    type: 'wrong_first_heading',
                    element: heading.tagName,
                    message: 'First heading should be H1'
                });
            }
            
            if (currentLevel > previousLevel + 1) {
                issues.push({
                    type: 'skipped_heading_level',
                    element: heading.tagName,
                    message: `Heading levels should not skip from H${previousLevel} to H${currentLevel}`
                });
            }
            
            // Check for empty headings
            if (!heading.textContent.trim()) {
                issues.push({
                    type: 'empty_heading',
                    element: heading.tagName,
                    message: 'Heading should not be empty'
                });
            }
            
            previousLevel = currentLevel;
        });

        return {
            test: 'Heading Structure',
            passed: issues.length === 0,
            issues: issues
        };
    }

    testAltText() {
        const images = Array.from(document.querySelectorAll('img'));
        const issues = [];

        images.forEach(img => {
            const alt = img.getAttribute('alt');
            const src = img.getAttribute('src');
            
            if (alt === null) {
                issues.push({
                    type: 'missing_alt',
                    src: src,
                    message: 'Image missing alt attribute'
                });
            } else if (alt === '' && !img.hasAttribute('role')) {
                // Empty alt is okay for decorative images, but should have role="presentation"
                issues.push({
                    type: 'unclear_decorative',
                    src: src,
                    message: 'Decorative image should have role="presentation"'
                });
            } else if (alt && alt.length > 125) {
                issues.push({
                    type: 'long_alt',
                    src: src,
                    altLength: alt.length,
                    message: 'Alt text should be concise (under 125 characters)'
                });
            }
        });

        return {
            test: 'Alternative Text',
            passed: issues.length === 0,
            issues: issues
        };
    }

    generateAccessibilityReport(results) {
        const report = {
            timestamp: new Date().toISOString(),
            overallScore: this.calculateOverallScore(results),
            totalTests: results.length,
            passedTests: results.filter(r => r.passed).length,
            results: results,
            summary: this.generateSummary(results)
        };

        console.table(results.map(r => ({
            Test: r.test,
            Status: r.passed ? '✅ PASS' : '❌ FAIL',
            Issues: r.issues?.length || 0
        })));

        return report;
    }

    calculateOverallScore(results) {
        const totalPossible = results.length * 100;
        const earnedPoints = results.reduce((sum, result) => {
            if (result.passed) return sum + 100;
            
            // Partial credit based on severity of issues
            const highSeverityIssues = result.issues?.filter(i => i.severity === 'high').length || 0;
            const mediumSeverityIssues = result.issues?.filter(i => i.severity === 'medium').length || 0;
            const lowSeverityIssues = result.issues?.filter(i => i.severity === 'low').length || 0;
            
            const deduction = (highSeverityIssues * 25) + (mediumSeverityIssues * 15) + (lowSeverityIssues * 5);
            return sum + Math.max(0, 100 - deduction);
        }, 0);

        return Math.round((earnedPoints / totalPossible) * 100);
    }
}
```

### Manual Testing Checklist

```markdown
# Manual Accessibility Testing Checklist

## Screen Reader Testing (NVDA/JAWS/VoiceOver)

### Navigation Testing
- [ ] Page title is read when page loads
- [ ] Headings provide logical document outline
- [ ] Skip links work and are announced
- [ ] All interactive elements are focusable
- [ ] Focus order is logical and intuitive
- [ ] Form labels are associated and read correctly
- [ ] Error messages are announced immediately
- [ ] Dynamic content changes are announced
- [ ] Tables have proper headers and captions
- [ ] Lists are identified as lists with item counts

### Interactive Elements
- [ ] Buttons have clear, descriptive labels
- [ ] Links describe their purpose or destination
- [ ] Form controls have labels and instructions
- [ ] Required fields are identified
- [ ] Form validation errors are clear and actionable
- [ ] ARIA live regions announce updates
- [ ] Dialog boxes are properly labeled and managed
- [ ] Expandable content is indicated and manageable

## Keyboard Navigation Testing

### Basic Navigation
- [ ] All functionality accessible without mouse
- [ ] Tab order is logical and efficient
- [ ] Focus indicators are visible at 4.5:1 contrast
- [ ] Skip links bypass repetitive content
- [ ] Arrow keys work in appropriate contexts
- [ ] Enter and Space activate appropriate elements
- [ ] Escape closes dialogs and cancels actions

### Complex Interactions
- [ ] Lock conflict dialogs are keyboard accessible
- [ ] Interactive training modules work with keyboard
- [ ] Data tables can be navigated with arrow keys
- [ ] Custom dropdowns work with keyboard
- [ ] Modal dialogs trap focus appropriately
- [ ] Focus returns to logical location after modal closes

## Visual Testing

### Color and Contrast
- [ ] Text meets WCAG AA contrast requirements (4.5:1)
- [ ] Large text meets WCAG AA contrast requirements (3:1)
- [ ] UI components meet contrast requirements (3:1)
- [ ] Information not conveyed by color alone
- [ ] Focus indicators are visible and distinct
- [ ] Status indicators work without color

### Layout and Scaling
- [ ] Content readable at 200% zoom without horizontal scroll
- [ ] Text reflows properly when enlarged
- [ ] No content is cut off or overlapped
- [ ] Touch targets are at least 44x44 pixels
- [ ] Responsive design works across screen sizes
- [ ] Content order remains logical on mobile

## Cognitive Accessibility

### Content Clarity
- [ ] Language is clear and appropriate for audience
- [ ] Instructions are simple and actionable
- [ ] Error messages provide clear guidance
- [ ] Process steps are clearly outlined
- [ ] Help information is easily accessible
- [ ] Complex concepts are explained simply

### Navigation and Orientation
- [ ] Current location is always clear
- [ ] Navigation is consistent across pages
- [ ] Breadcrumbs show current location
- [ ] Progress indicators show completion status
- [ ] Related information is grouped logically
- [ ] Users can return to previous steps easily
```

## Documentation Maintenance

### Accessibility Review Process

```yaml
# Accessibility review workflow
Review_Schedule:
  Content_Review: Monthly
  Code_Review: With every release
  User_Testing: Quarterly
  Full_Audit: Annually

Review_Checklist:
  - Update accessibility statement
  - Test with latest assistive technology versions
  - Review user feedback for accessibility issues
  - Update training materials with new best practices
  - Verify compliance with updated WCAG guidelines
  - Test on new browsers and devices

Stakeholder_Responsibilities:
  Content_Authors:
    - Write clear, simple language
    - Provide alternative text for images
    - Use proper heading structure
    - Include captions for videos
  
  Developers:
    - Implement semantic HTML
    - Ensure keyboard accessibility
    - Test with screen readers
    - Maintain ARIA attributes
  
  Designers:
    - Meet color contrast requirements
    - Design clear focus indicators
    - Consider cognitive load
    - Test with users with disabilities
  
  Quality_Assurance:
    - Run automated accessibility tests
    - Perform manual testing
    - Document accessibility issues
    - Verify fixes are effective
```

### Accessibility Statement Template

```html
<!-- Accessibility Statement -->
<div class="accessibility-statement" role="region" aria-labelledby="accessibility-title">
    <h2 id="accessibility-title">Accessibility Statement</h2>
    
    <p>We are committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.</p>
    
    <h3>Conformance Status</h3>
    <p>The <a href="https://www.w3.org/WAI/WCAG21/quickref/">Web Content Accessibility Guidelines (WCAG)</a> defines requirements for designers and developers to improve accessibility for people with disabilities. It defines three levels of conformance: Level A, Level AA, and Level AAA. This documentation is fully conformant with WCAG 2.1 level AA.</p>
    
    <h3>Feedback</h3>
    <p>We welcome your feedback on the accessibility of this documentation. Please let us know if you encounter accessibility barriers:</p>
    <ul>
        <li>Email: <a href="mailto:accessibility@company.com">accessibility@company.com</a></li>
        <li>Phone: <a href="tel:+1234567890">+1 (234) 567-8900</a></li>
        <li>Address: 123 Accessibility St, Inclusive City, IC 12345</li>
    </ul>
    
    <h3>Compatibility with Browsers and Assistive Technology</h3>
    <p>This documentation is designed to be compatible with the following assistive technologies:</p>
    <ul>
        <li>Screen readers: NVDA, JAWS, VoiceOver</li>
        <li>Voice recognition software: Dragon NaturallySpeaking</li>
        <li>Keyboard navigation</li>
        <li>Switch navigation</li>
        <li>High contrast mode</li>
    </ul>
    
    <h3>Technical Specifications</h3>
    <p>Accessibility of this documentation relies on the following technologies to work with the particular combination of web browser and any assistive technologies or plugins installed on your computer:</p>
    <ul>
        <li>HTML</li>
        <li>WAI-ARIA</li>
        <li>CSS</li>
        <li>JavaScript</li>
    </ul>
    
    <h3>Assessment Approach</h3>
    <p>We assessed the accessibility of this documentation by the following approaches:</p>
    <ul>
        <li>Self-evaluation using automated testing tools</li>
        <li>Manual testing with screen readers</li>
        <li>User testing with people with disabilities</li>
        <li>Third-party accessibility audit</li>
    </ul>
    
    <p><strong>Last updated:</strong> <time datetime="2025-07-31">July 31, 2025</time></p>
</div>
```

This accessibility guidelines document ensures that the NC Lock Management documentation is inclusive, usable, and compliant with international accessibility standards, providing equal access to information for all users regardless of their abilities or the assistive technologies they use.