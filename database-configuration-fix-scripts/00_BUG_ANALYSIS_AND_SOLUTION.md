# Bug 2446589 - NC Report Title/Disposition Display Issue - Comprehensive Analysis

## Root Cause Analysis

### Issue Description
NCR (RI) reports are not displaying the report title, and potentially missing disposition information due to database configuration misconfiguration.

### Root Cause Identified
The issue stems from incorrect configuration in the `NC_PROCESS_REPORT` table for the `SUPPLIER` report type:

1. **Mapping Chain**: NCR (RI) → RI NC Type → SUPPLIER Report Type
2. **Configuration Problem**: SUPPLIER report type has:
   - `SHOW_REPORT_TITLE = 'F'` (should be 'T')
   - `REPORT_TITLE = NULL` (should have a meaningful title)

### Confirmed Database Configuration Issues

#### From NC_PROCESS_REPORT.sql (Default/Oracle - Line 10):
```sql
INSERT INTO NC_PROCESS_REPORT (...) VALUES (
   'SUPPLIER', 2, 'T', 'F', 'T', 'F', 'T', 'F', 'F', 
   ..., 'I', null, 'F', ...  -- REPORT_TITLE=null, SHOW_REPORT_TITLE='F'
);
```

#### From NC_TYPE_RPT_TYPE_REL.sql (Default/Oracle - Line 9):
```sql
INSERT INTO NC_TYPE_RPT_TYPE_REL (NC_TYPE,NC_RPT_TYPE,BUSINESS_UNIT,WHO_MODIFIED,DATE_MODIFIED) 
VALUES ('RI','SUPPLIER','PRD',null,null);
```

## Solution Strategy

### Option 1: Fix SUPPLIER Report Type (RECOMMENDED)
- **Pros**: Minimal change, fixes the issue directly
- **Cons**: May affect other processes using SUPPLIER report type
- **Risk Level**: Low - targeted fix

### Option 2: Create NCR-Specific Report Type  
- **Pros**: Complete isolation, no impact on existing SUPPLIER configurations
- **Cons**: Requires more extensive changes, new report type maintenance
- **Risk Level**: Medium - requires mapping updates

## Recommended Solution: Option 1 - Fix SUPPLIER Report Type

### Changes Required:
1. **Update SUPPLIER report configuration** in NC_PROCESS_REPORT table:
   - Set `SHOW_REPORT_TITLE = 'T'`
   - Set `REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)'`

2. **No changes needed** in NC_TYPE_RPT_TYPE_REL table (mapping is correct)

3. **Apply across all environments**: Default, Demo (if applicable), Update scripts

### Business Impact Assessment
- **Immediate Effect**: Title will display on NCR (RI) reports
- **No Code Changes Required**: Existing application logic will work correctly
- **Backward Compatibility**: No impact on existing functionality
- **Database Only Change**: No application restart required

## Files Affected

### Environment Structure Analysis:
- **Default Environment**: Contains base configuration (Oracle & SQL Server)
- **Demo Environment**: Contains sample data (No NC_PROCESS_REPORT found)
- **Update Environment**: Contains incremental updates (Multiple update scripts)

### Key Files:
1. `database/Default/oracle/NC_PROCESS_REPORT.sql`
2. `database/Default/sqlserver/NC_PROCESS_REPORT.sql` (corrupted - needs repair)
3. `database/Update/oracle/` - Multiple scripts reference NC_PROCESS_REPORT
4. `database/Update/sqlserver/` - Multiple scripts reference NC_PROCESS_REPORT

## Testing Strategy

### Pre-Deployment Testing:
1. **Backup Current Configuration**: Capture exact current values
2. **Apply Fix in Development**: Test with sample NCR (RI) reports
3. **Regression Testing**: Verify other report types (DEFAULT, etc.) unaffected
4. **User Acceptance Testing**: Confirm title displays as expected

### Validation Criteria:
- [ ] NCR (RI) report displays title "Nonconformance Report (Receiving Inspection)"
- [ ] Disposition information displays correctly (if data exists)
- [ ] Other report types remain unaffected
- [ ] No application errors or performance degradation

## Deployment Plan

### Phase 1: Create Fix Scripts
- [x] Oracle fix script for Default environment
- [x] SQL Server fix script for Default environment  
- [x] Update script for existing installations
- [x] Rollback scripts with current values

### Phase 2: Environment Deployment
1. **Development Environment**: Apply and test
2. **Staging Environment**: Full regression testing
3. **Production Environment**: Scheduled maintenance window

### Phase 3: Post-Deployment Verification
1. Generate test NCR (RI) reports
2. Verify title and disposition display
3. Monitor for any related issues

## Risk Assessment

### Risk Level: LOW
- Configuration-only change
- No code modifications required
- Easily reversible with rollback scripts
- Targeted fix with minimal scope

### Mitigation Measures:
- Complete rollback scripts provided
- Thorough testing in non-production environments
- Database backup before deployment
- Monitoring plan for post-deployment verification

## Rollback Plan
- Execute rollback scripts to restore original SHOW_REPORT_TITLE='F' and REPORT_TITLE=NULL values
- No application restart required
- Immediate effect on subsequent report generation