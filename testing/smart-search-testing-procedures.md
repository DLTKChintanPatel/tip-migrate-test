# SmartSearch Integration Testing Procedures

## Overview

This document provides comprehensive testing procedures for the SmartSearch component integration with the NC (Nonconformance) module. The testing covers functionality, integration, performance, security, and user experience aspects.

## Prerequisites

### Required Setup
1. **Backend Services**: NLS API endpoints must be available and configured
2. **Database**: NLS tables must be created and populated with test data
3. **Authentication**: User must be logged in with appropriate permissions
4. **Module Access**: User must have access to the NC module

### Test Environment Configuration
- **Test Database**: Use a dedicated test environment with sample NC data
- **AI Service**: Ensure Azure OpenAI service is configured and accessible
- **User Permissions**: Test with different user roles (admin, regular user, supplier-restricted)

## Test Categories

### 1. Component Integration Tests

#### Test 1.1: SmartSearch Component Loading
**Objective**: Verify SmartSearch component loads correctly in NC module

**Steps**:
1. Navigate to NC List page
2. Verify SmartSearch component appears above the query builder
3. Check that all UI elements are visible:
   - Search input field
   - Search button
   - History button
   - Examples button
   - Clear button

**Expected Results**:
- Component renders without errors
- All buttons are functional
- Placeholder text is appropriate for NC module
- Component styling matches TIP design system

#### Test 1.2: Event Handler Integration
**Objective**: Verify event handlers connect properly with NC module

**Steps**:
1. Open browser developer console
2. Enter a simple search query: "Show all NCs"
3. Click search button
4. Monitor console for event emissions

**Expected Results**:
- `searchResult` event emitted with proper data structure
- `onSmartSearchResult` method called in ncList component
- No JavaScript errors in console

### 2. Functional Testing

#### Test 2.1: Basic Search Functionality
**Objective**: Test basic natural language search capabilities

**Test Cases**:

| Test Case | Natural Language Query | Expected Behavior |
|-----------|----------------------|-------------------|
| 2.1.1 | "Show all NCs" | Returns all visible NCs for user |
| 2.1.2 | "Find high priority NCs" | Filters by priority = HIGH |
| 2.1.3 | "Show NCs created today" | Filters by creation date = today |
| 2.1.4 | "Find NCs assigned to me" | Filters by assigned user = current user |
| 2.1.5 | "Show open NCs" | Filters by status != CLOSED |

**Steps for each test case**:
1. Clear any existing filters
2. Enter the natural language query
3. Click search or press Enter
4. Verify results match expected criteria
5. Check grid displays appropriate data

#### Test 2.2: Complex Query Testing
**Objective**: Test multi-criteria and complex natural language queries

**Test Cases**:

| Test Case | Natural Language Query | Expected Criteria |
|-----------|----------------------|-------------------|
| 2.2.1 | "Show high priority NCs created last week assigned to John" | Priority=HIGH AND Date=LAST_WEEK AND Assigned=John |
| 2.2.2 | "Find NCs for part number A12345 with status NEW" | Part=A12345 AND Status=NEW |
| 2.2.3 | "Show NCs due in the next 3 days" | Due Date <= TODAY+3 |
| 2.2.4 | "Find closed NCs from last month" | Status=CLOSED AND Date=LAST_MONTH |

#### Test 2.3: Special Query Options
**Objective**: Test special boolean options (showLine, showTrace, limitToLevelOne)

**Test Cases**:
1. "Show NCs with line details" → showLine=true
2. "Find NCs with traceability information" → showTrace=true
3. "Show level one NCs only" → limitToLevelOne=true

### 3. Error Handling Tests

#### Test 3.1: Invalid Query Handling
**Objective**: Verify system handles invalid or malformed queries gracefully

**Test Cases**:
1. **Empty Query**: Submit empty search field
2. **Very Long Query**: Submit query > 500 characters
3. **Special Characters**: Submit query with SQL injection attempts
4. **Nonsensical Query**: Submit "asdkfj lkajsdf lkjasdf"

**Expected Results**:
- Appropriate error messages displayed
- No system crashes or unhandled exceptions
- Security validations prevent malicious queries

#### Test 3.2: Network Error Handling
**Objective**: Test behavior when backend services are unavailable

**Test Cases**:
1. **Backend Offline**: Simulate NLS API unavailability
2. **Timeout**: Test with network delays
3. **Invalid Response**: Mock malformed API responses

**Expected Results**:
- User-friendly error messages
- Graceful degradation
- System remains stable

### 4. User Experience Tests

#### Test 4.1: Search History Functionality
**Objective**: Test recent query storage and retrieval

**Steps**:
1. Perform several different searches
2. Click the history button
3. Verify recent queries appear
4. Click a recent query to re-execute it

**Expected Results**:
- Recent queries stored and displayed
- Clicking history item re-executes search
- History limited to reasonable number (10 items)

#### Test 4.2: Example Queries
**Objective**: Test example query functionality

**Steps**:
1. Click the examples button
2. Verify NC-specific examples appear
3. Click an example query
4. Verify it executes correctly

**Expected Results**:
- Examples relevant to NC module
- Examples execute successfully
- Examples help users understand capabilities

#### Test 4.3: Keyboard Shortcuts
**Objective**: Test keyboard interaction

**Test Cases**:
1. **Enter Key**: Press Enter to execute search
2. **Escape Key**: Press Escape to clear search
3. **Tab Navigation**: Navigate through UI elements

### 5. Integration Tests

#### Test 5.1: Existing Functionality Preservation
**Objective**: Ensure existing NC module functionality remains intact

**Test Cases**:
1. **Manual Query Builder**: Verify traditional query builder still works
2. **Grid Operations**: Test sorting, filtering, pagination
3. **Record Actions**: Test edit, delete, copy operations
4. **Export Functions**: Test data export functionality
5. **Permissions**: Verify user access controls work

#### Test 5.2: Query Source Handling
**Objective**: Test different query sources work together

**Steps**:
1. Use SmartSearch to filter data
2. Use manual query builder to add additional filters
3. Use quick find to search within results
4. Clear all queries

**Expected Results**:
- Different query sources work together seamlessly
- No conflicts between query methods
- Clear operations reset all query types

### 6. Performance Tests

#### Test 6.1: Search Response Time
**Objective**: Measure search performance

**Metrics**:
- **Target Response Time**: < 10 seconds for AI processing
- **Cached Response Time**: < 1 second for cached queries
- **UI Responsiveness**: Interface remains responsive during search

**Test Cases**:
1. **Simple Queries**: Basic single-criteria searches
2. **Complex Queries**: Multi-criteria searches
3. **Large Datasets**: Searches returning many results
4. **Concurrent Users**: Multiple users searching simultaneously

#### Test 6.2: Memory Usage
**Objective**: Monitor memory consumption

**Steps**:
1. Open browser developer tools
2. Monitor memory usage during search operations
3. Perform multiple searches
4. Check for memory leaks

### 7. Security Tests

#### Test 7.1: Input Validation
**Objective**: Verify malicious input is properly handled

**Test Cases**:
1. **SQL Injection**: Attempt SQL injection in natural language
2. **Script Injection**: Attempt XSS in search queries
3. **Command Injection**: Attempt system command injection
4. **Path Traversal**: Attempt file system access

**Expected Results**:
- All malicious attempts blocked
- Proper error messages (without revealing system details)
- Security events logged

#### Test 7.2: Access Control
**Objective**: Verify user permissions are respected

**Test Cases**:
1. **Data Filtering**: Supplier-restricted users see only their data
2. **Field Access**: Users can only search allowed fields
3. **Operation Limits**: Query limitations enforced

### 8. Compatibility Tests

#### Test 8.1: Browser Compatibility
**Objective**: Test across different browsers and versions

**Browsers to Test**:
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest version)
- Edge (latest version)

#### Test 8.2: Mobile Responsiveness
**Objective**: Test mobile device compatibility

**Test Cases**:
1. **Tablet View**: Test on tablet-sized screens
2. **Mobile View**: Test on mobile phones
3. **Touch Interaction**: Test touch-based interaction
4. **Responsive Design**: Verify layout adapts properly

## Test Data Requirements

### Sample NC Records
Create test data covering:
- Different priorities (HIGH, MEDIUM, LOW)
- Various statuses (NEW, WCL, CLS, INP, APR, REJ)
- Multiple users and assignments
- Different date ranges
- Various part numbers and suppliers
- Different types and categories

### Test Users
Create test users with:
- Admin privileges
- Regular user access
- Supplier-restricted access
- Different business units

## Automated Testing Scripts

### Unit Test Structure
```typescript
describe('SmartSearchComponent', () => {
  it('should render correctly', () => {
    // Component rendering test
  });
  
  it('should emit search events', () => {
    // Event emission test
  });
  
  it('should handle errors gracefully', () => {
    // Error handling test
  });
});
```

### Integration Test Structure
```typescript
describe('SmartSearch NC Integration', () => {
  it('should integrate with queryNc method', () => {
    // Integration test
  });
  
  it('should preserve existing functionality', () => {
    // Regression test
  });
});
```

## Test Execution Schedule

### Phase 1: Component Tests (Day 1)
- Component integration tests
- Basic functionality tests
- UI/UX tests

### Phase 2: Integration Tests (Day 2)
- NC module integration
- Existing functionality preservation
- Query source handling

### Phase 3: Advanced Tests (Day 3)
- Performance tests
- Security tests
- Error handling tests

### Phase 4: Compatibility Tests (Day 4)
- Browser compatibility
- Mobile responsiveness
- User acceptance testing

## Success Criteria

### Functional Requirements
- [ ] All natural language queries process correctly
- [ ] Integration with existing NC module seamless
- [ ] No regression in existing functionality
- [ ] User experience intuitive and responsive

### Performance Requirements
- [ ] Search response time < 10 seconds
- [ ] Cached queries < 1 second
- [ ] No memory leaks detected
- [ ] UI remains responsive

### Security Requirements
- [ ] All malicious inputs blocked
- [ ] User permissions respected
- [ ] Security validation complete
- [ ] Audit logging functional

### Compatibility Requirements
- [ ] Works across supported browsers
- [ ] Mobile responsive design
- [ ] Accessibility compliant
- [ ] Integrates with existing architecture

## Issue Reporting Template

When reporting issues found during testing:

```markdown
## Issue Report

**Test Case**: [Test case identifier]
**Severity**: [Critical/High/Medium/Low]
**Browser**: [Browser and version]
**User**: [Test user type]

### Description
[Detailed description of the issue]

### Steps to Reproduce
1. [Step 1]
2. [Step 2]
3. [Step 3]

### Expected Result
[What should happen]

### Actual Result
[What actually happened]

### Screenshots/Logs
[Any supporting evidence]

### Workaround
[Temporary solution if available]
```

## Sign-off Checklist

Before considering SmartSearch integration complete:

- [ ] All test cases executed successfully
- [ ] No critical or high-severity issues remain
- [ ] Performance benchmarks met
- [ ] Security validation passed
- [ ] User acceptance criteria satisfied
- [ ] Documentation complete
- [ ] Training materials prepared
- [ ] Rollback plan tested

---

**Last Updated**: [Date]
**Prepared By**: Agent 6 - Module Integration Agent
**Review Status**: Ready for Review