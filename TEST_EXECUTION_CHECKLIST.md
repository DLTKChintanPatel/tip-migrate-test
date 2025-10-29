# Test Execution Checklist
## Dashboard Enhancement Project - QA Validation

**Document Version:** 1.0
**Created:** 2025-10-28
**Purpose:** Quick reference checklist for test execution

---

## Pre-Test Setup Checklist

### Environment Setup
- [ ] Access to QA/Staging environment confirmed
- [ ] Test database populated with sample data
- [ ] All test user accounts created and credentials verified
- [ ] Browser versions updated to latest

### Test User Accounts Required
- [ ] **Admin User:** allowDashboardConfig = "T", not supplier
- [ ] **Regular User:** allowDashboardConfig = "F", not supplier
- [ ] **Supplier User:** isSupplier = true
- [ ] **Manager User:** has supervisedLoginIdList populated
- [ ] **SFE User:** moduleId = SFE

### Test Data Requirements
- [ ] Dashboard charts configured (at least 5)
- [ ] Trend configurations created
- [ ] Work order records populated
- [ ] Approval group assignments created
- [ ] Supplier performance data available
- [ ] Datasets configured in Data Manager (at least 3)

### Browser Setup
- [ ] **Chrome** (latest version) - Primary browser
- [ ] **Firefox** (latest version) - Secondary browser
- [ ] **Safari** (latest version) - macOS only
- [ ] **Edge** (latest version) - Windows only
- [ ] Browser DevTools shortcuts memorized (F12 or Cmd+Opt+I)

### Accessibility Tools
- [ ] **Screen Reader:** NVDA (Windows) or VoiceOver (macOS) enabled
- [ ] **Lighthouse:** Available in Chrome DevTools
- [ ] **axe DevTools:** Browser extension installed (optional)
- [ ] Keyboard shortcuts documented

### Documentation Ready
- [ ] Test plan document open (COMPREHENSIVE_REGRESSION_TEST_PLAN.md)
- [ ] Bug report template ready (BUG_REPORTS.md)
- [ ] Screenshot tool available (Snipping Tool, macOS Screenshot, etc.)
- [ ] Screen recording tool available (OBS, QuickTime, etc.)

---

## Daily Test Session Checklist

### Session Start (Every Test Day)
- [ ] Clear browser cache and cookies
- [ ] Open browser DevTools (F12)
- [ ] Open Console tab (monitor for errors throughout)
- [ ] Open Network tab (monitor API calls)
- [ ] Start screen recording (optional but recommended)
- [ ] Note session date, time, and browser in test log

### During Testing
- [ ] Execute test cases in sequential order
- [ ] Mark test status immediately (Pass/Fail)
- [ ] Screenshot any failures immediately
- [ ] Note console errors for each failure
- [ ] Check Network tab for failed API calls
- [ ] Document unexpected behaviors (even if not failures)

### Session End
- [ ] Save test results
- [ ] Create bug reports for all failures
- [ ] Update test metrics
- [ ] Notify team of critical (P1) bugs
- [ ] Commit updated test documents to git

---

## Test Execution by Category

### Category 1: Tab Navigation (8 Tests)
**Estimated Time:** 15 minutes

- [ ] TC-001: Default tab load (Summary active)
- [ ] TC-002: Charting tab activation
- [ ] TC-003: New Charts tab activation
- [ ] TC-004: Arrow key left navigation
- [ ] TC-005: Arrow key right navigation
- [ ] TC-006: Tab key navigation
- [ ] TC-007: Enter key activation
- [ ] TC-008: Tab state persistence

**Pass/Fail:** _____ / 8

---

### Category 2: Summary Tab (12 Tests)
**Estimated Time:** 30 minutes

- [ ] TC-009: Action count grid display
- [ ] TC-010: Action count grid data load
- [ ] TC-011: Work order call board grid
- [ ] TC-012: Approval group grid
- [ ] TC-013: Total counts calculation
- [ ] TC-014: Trend grid load
- [ ] TC-015: Add trend row button
- [ ] TC-016: Remove trend row disabled
- [ ] TC-017: Remove trend row enabled
- [ ] TC-018: Show currently logged in user
- [ ] TC-019: Show supervised by
- [ ] TC-020: Refresh queries

**Pass/Fail:** _____ / 12

---

### Category 3: Charting Tab (18 Tests)
**Estimated Time:** 45 minutes

- [ ] TC-021: Add chart button visible (admin)
- [ ] TC-022: Add chart button hidden (regular user)
- [ ] TC-023: Add chart modal opens
- [ ] TC-024: Chart selection dropdown
- [ ] TC-025: Add chart to dashboard
- [ ] TC-026: Duplicate chart warning
- [ ] TC-027: Chart in sortable grid
- [ ] TC-028: Chart refresh button
- [ ] TC-029: Remove chart confirmation
- [ ] TC-030: Remove chart from dashboard
- [ ] TC-031: Chart drag and drop
- [ ] TC-032: Chart order persistence
- [ ] TC-033: Chart order database save
- [ ] TC-034: Data Manager button visible
- [ ] TC-035: Data Manager navigation
- [ ] TC-036: Chart Wizard button visible
- [ ] TC-037: Chart Wizard navigation
- [ ] TC-038: Supplier user charts

**Pass/Fail:** _____ / 18

---

### Category 4: New Charts Tab (13 Tests)
**Estimated Time:** 30 minutes

- [ ] TC-039: 5 charts load
- [ ] TC-040: Chart 1 (Performance Overview)
- [ ] TC-041: Chart 2 (Trend Analysis)
- [ ] TC-042: Chart 3 (Status Distribution)
- [ ] TC-043: Chart 4 (Completion Rate gauge)
- [ ] TC-044: Chart 5 (Workload Distribution)
- [ ] TC-045: Refresh all charts button
- [ ] TC-046: Individual refresh Chart 1
- [ ] TC-047: Individual refresh Charts 2-5
- [ ] TC-048: Export button
- [ ] TC-049: Loading indicator
- [ ] TC-050: Error handling
- [ ] TC-051: Lazy loading

**Pass/Fail:** _____ / 13

---

### Category 5: Chart Wizard (10 Tests)
**Estimated Time:** 25 minutes

- [ ] TC-052: Chart Wizard grid display
- [ ] TC-053: Add new chart button
- [ ] TC-054: Chart name field
- [ ] TC-055: Chart type dropdown
- [ ] TC-056: Dataset dropdown
- [ ] TC-057: Axis label fields
- [ ] TC-058: Required field validation
- [ ] TC-059: Edit existing chart
- [ ] TC-060: Save chart configuration
- [ ] TC-061: Delete chart

**Pass/Fail:** _____ / 10

---

### Category 6: Data Manager (11 Tests)
**Estimated Time:** 30 minutes

- [ ] TC-062: Data Manager grid display
- [ ] TC-063: Add dataset button
- [ ] TC-064: Dataset type radio buttons
- [ ] TC-065: Data source dropdown
- [ ] TC-066: Update frequency options
- [ ] TC-067: Custom frequency fields
- [ ] TC-068: Query builder add condition
- [ ] TC-069: Test query button
- [ ] TC-070: Notification template selection
- [ ] TC-071: Save dataset
- [ ] TC-072: Edit dataset

**Pass/Fail:** _____ / 11

---

### Category 7: Visual Enhancements (8 Tests)
**Estimated Time:** 20 minutes

- [ ] TC-073: Material Design colors
- [ ] TC-074: Smooth animations
- [ ] TC-075: Enhanced tooltips
- [ ] TC-076: Legend improvements
- [ ] TC-077: Gauge color zones
- [ ] TC-078: Supplier chart colors
- [ ] TC-079: Export visual quality
- [ ] TC-080: Responsive layout

**Pass/Fail:** _____ / 8

---

### Category 8: Accessibility (11 Tests)
**Estimated Time:** 45 minutes

**IMPORTANT:** Enable screen reader for these tests

- [ ] TC-081: Tab order logical flow
- [ ] TC-082: ARIA labels on controls
- [ ] TC-083: Loading state announces
- [ ] TC-084: Error messages alert role
- [ ] TC-085: Chart images descriptions
- [ ] TC-086: Keyboard navigation (all)
- [ ] TC-087: Color contrast text
- [ ] TC-088: Color contrast semantic
- [ ] TC-089: Focus indicators visible
- [ ] TC-090: Tab list announcement
- [ ] TC-091: Chart update announcements

**Pass/Fail:** _____ / 11

---

### Category 9: Role-Based Access (9 Tests)
**Estimated Time:** 30 minutes

**IMPORTANT:** Switch between user accounts for these tests

- [ ] TC-092: Admin user all features
- [ ] TC-093: Regular user limited features
- [ ] TC-094: Supplier user supplier charts
- [ ] TC-095: Chart Wizard access denied
- [ ] TC-096: Data Manager access denied
- [ ] TC-097: Supervised user data access
- [ ] TC-098: SFE module access
- [ ] TC-099: Non-SFE no SFE dashboard
- [ ] TC-100: Supplier trend management hidden

**Pass/Fail:** _____ / 9

---

### Category 10: Integration (8 Tests)
**Estimated Time:** 30 minutes

- [ ] TC-101: Chart Wizard creates with theme
- [ ] TC-102: Data Manager dataset in Chart Wizard
- [ ] TC-103: User preference persistence
- [ ] TC-104: Backend service data load
- [ ] TC-105: Chart Wizard edit updates dashboard
- [ ] TC-106: Data Manager query reflects
- [ ] TC-107: Notification template
- [ ] TC-108: Chart export from dashboard

**Pass/Fail:** _____ / 8

---

### Category 11: Edge Cases (10 Tests)
**Estimated Time:** 30 minutes

- [ ] TC-109: Empty dataset
- [ ] TC-110: Very large dataset (1000+ rows)
- [ ] TC-111: Null values
- [ ] TC-112: Undefined values
- [ ] TC-113: Special characters
- [ ] TC-114: Rapid clicking stress test
- [ ] TC-115: Slow network throttled
- [ ] TC-116: Concurrent user actions
- [ ] TC-117: Long chart names
- [ ] TC-118: Maximum charts on dashboard

**Pass/Fail:** _____ / 10

---

### Category 12: Cross-Browser (4 Tests)
**Estimated Time:** 4 hours (all tests repeated per browser)

**IMPORTANT:** Repeat ALL above tests in each browser

- [ ] TC-119: Chrome compatibility (run all 118 tests)
- [ ] TC-120: Firefox compatibility (run all 118 tests)
- [ ] TC-121: Safari compatibility (run all 118 tests)
- [ ] TC-122: Edge compatibility (run all 118 tests)

**Pass/Fail:** _____ / 4

---

## Critical Path Testing

If time is limited, prioritize these **TOP 25 CRITICAL TESTS**:

### Must-Test (Critical Path)
1. [ ] TC-001: Default tab load
2. [ ] TC-002: Charting tab activation
3. [ ] TC-003: New Charts tab activation
4. [ ] TC-020: Refresh queries
5. [ ] TC-025: Add chart to dashboard
6. [ ] TC-028: Chart refresh button
7. [ ] TC-030: Remove chart
8. [ ] TC-032: Chart order persistence
9. [ ] TC-039: New Charts tab 5 charts load
10. [ ] TC-045: Refresh new chart tab
11. [ ] TC-060: Save chart configuration
12. [ ] TC-071: Save dataset
13. [ ] TC-081: Tab order logical flow
14. [ ] TC-086: Keyboard navigation
15. [ ] TC-087: Color contrast text
16. [ ] TC-092: Admin user all features
17. [ ] TC-093: Regular user limited features
18. [ ] TC-094: Supplier user supplier charts
19. [ ] TC-101: Chart Wizard creates with theme
20. [ ] TC-103: User preference persistence
21. [ ] TC-104: Backend service data load
22. [ ] TC-109: Empty dataset handling
23. [ ] TC-110: Large dataset performance
24. [ ] TC-115: Slow network
25. [ ] TC-119-122: One full browser test suite

**Critical Path Pass/Fail:** _____ / 25

---

## Test Metrics Summary

### Overall Progress
- **Total Test Cases:** 122
- **Tests Completed:** _____ / 122
- **Tests Passed:** _____ / 122
- **Tests Failed:** _____ / 122
- **Pass Rate:** _____%

### Bugs Found
- **P1 (Critical):** _____
- **P2 (High):** _____
- **P3 (Medium):** _____
- **P4 (Low):** _____
- **Total Bugs:** _____

### Time Tracking
- **Estimated Total Time:** 8-10 hours (all tests)
- **Actual Time Spent:** _____ hours
- **Average Time per Test:** _____ minutes

### Completion Criteria
- [ ] All 122 tests executed
- [ ] Pass rate ≥ 95% (116+ tests passing)
- [ ] All P1 bugs resolved
- [ ] All P2 bugs resolved or accepted
- [ ] Accessibility tests passing
- [ ] RBAC tests passing
- [ ] Cross-browser tests passing (at least 2 browsers)
- [ ] No console errors observed
- [ ] Test sign-off obtained

---

## Quick Reference: Console Errors to Watch For

### JavaScript Errors
```
❌ Uncaught TypeError: Cannot read property 'X' of undefined
❌ Uncaught ReferenceError: X is not defined
❌ TypeError: X is not a function
```

### DevExtreme Chart Errors
```
❌ dx.viz.charts.js: Invalid configuration
❌ E2201 - Chart data is incorrect
❌ E2202 - Invalid series type
```

### Angular Errors
```
❌ Error: Cannot find module
❌ ExpressionChangedAfterItHasBeenCheckedError
❌ NullInjectorError: No provider for X
```

### Network Errors
```
❌ 404 Not Found
❌ 500 Internal Server Error
❌ Failed to fetch
❌ CORS policy blocked
```

**Action:** Screenshot and document ALL console errors in bug reports.

---

## Quick Reference: Keyboard Shortcuts

### Browser DevTools
- **Open DevTools:** F12 (Windows) | Cmd+Opt+I (Mac)
- **Console Tab:** Ctrl+2 | Cmd+2
- **Network Tab:** Ctrl+4 | Cmd+4
- **Elements Tab:** Ctrl+1 | Cmd+1

### Screen Readers
- **NVDA (Windows):**
  - Start/Stop: Ctrl+Alt+N
  - Read Next: Down Arrow
  - Stop Reading: Ctrl

- **VoiceOver (Mac):**
  - Start/Stop: Cmd+F5
  - Read Next: Ctrl+Opt+Right Arrow
  - Stop Reading: Ctrl

### Testing Navigation
- **Tab:** Next focusable element
- **Shift+Tab:** Previous focusable element
- **Enter:** Activate button/link
- **Space:** Activate button
- **Arrow Keys:** Navigate tabs/lists
- **Escape:** Close modal/dialog

---

## Daily Test Log Template

```
DATE: _______________
TESTER: _______________
BROWSER: _______________
SESSION START: _______________
SESSION END: _______________

TESTS EXECUTED: _____
TESTS PASSED: _____
TESTS FAILED: _____

BUGS FOUND:
- BUG-___: [Title] - P_
- BUG-___: [Title] - P_

NOTES:
_________________________________
_________________________________
_________________________________

BLOCKERS:
_________________________________
_________________________________

NEXT SESSION PLAN:
_________________________________
_________________________________
```

---

## Contact Information

### Escalation Path
- **P1 Bugs:** Notify immediately via Slack/Teams
- **P2 Bugs:** Report in daily standup
- **P3/P4 Bugs:** Document in bug tracker

### Key Contacts
- **QA Lead:** [Name] - [Email]
- **Dev Lead:** [Name] - [Email]
- **Product Owner:** [Name] - [Email]
- **Project Manager:** [Name] - [Email]

---

## Test Execution Tips

### Best Practices
1. **Test in isolation:** Clear cache before each session
2. **One browser at a time:** Complete all tests in one browser before switching
3. **Document as you go:** Don't wait until end of day to log results
4. **Screenshot liberally:** Capture failures immediately
5. **Use incognito mode:** Avoid extension interference
6. **Test with fresh eyes:** Take breaks every hour
7. **Question everything:** If something seems off, investigate

### Common Pitfalls to Avoid
- ❌ Rushing through tests without verifying results
- ❌ Not documenting failures thoroughly
- ❌ Skipping edge case tests
- ❌ Not testing with different user roles
- ❌ Ignoring console errors/warnings
- ❌ Not retesting after bug fixes
- ❌ Assuming previous tests still pass

### When Stuck
1. **Reread test case:** Ensure you understand requirements
2. **Check preconditions:** Verify test data exists
3. **Clear cache:** Browser cache can cause issues
4. **Try different browser:** May be browser-specific bug
5. **Check network tab:** API failures often cause test failures
6. **Ask for help:** Don't waste time stuck

---

## Sign-Off

### Test Execution Complete

**I certify that:**
- [ ] All tests have been executed according to test plan
- [ ] All failures have been documented with bug reports
- [ ] All console errors have been noted
- [ ] Test metrics are accurate and up-to-date
- [ ] Critical path tests have passed
- [ ] Deployment recommendation is based on objective results

**Tester Name:** _______________________________

**Signature:** _______________________________

**Date:** _______________________________

---

**Document End**

*Use this checklist alongside the comprehensive test plan for efficient test execution.*
