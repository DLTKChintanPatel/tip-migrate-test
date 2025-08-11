# Bug 2446589 - NCR Report Title Display Fix - Deployment Instructions

## Overview
This deployment package contains scripts to fix Bug 2446589 where NCR (RI) reports are not displaying report titles due to misconfigured SUPPLIER report type settings.

## Pre-Deployment Checklist
- [ ] **Database Backup**: Complete database backup performed
- [ ] **Maintenance Window**: Scheduled maintenance window confirmed
- [ ] **Testing Environment**: Fix validated in development/staging environment
- [ ] **Rollback Plan**: Rollback scripts tested and ready
- [ ] **Access Verified**: Database access and privileges confirmed

## Script Inventory

### Fix Scripts (Choose appropriate for your environment)
1. **01_ORACLE_DEFAULT_FIX.sql** - For Oracle databases (new installations)
2. **02_SQLSERVER_DEFAULT_FIX.sql** - For SQL Server databases (new installations)  
3. **03_UPDATE_ENVIRONMENT_ORACLE_FIX.sql** - For Oracle databases (existing installations)
4. **04_UPDATE_ENVIRONMENT_SQLSERVER_FIX.sql** - For SQL Server databases (existing installations)

### Rollback Scripts (Emergency use only)
1. **ROLLBACK_01_ORACLE_RESTORE_ORIGINAL.sql** - Oracle rollback
2. **ROLLBACK_02_SQLSERVER_RESTORE_ORIGINAL.sql** - SQL Server rollback

### Testing Scripts
1. **TEST_VALIDATION_ORACLE.sql** - Comprehensive validation for Oracle

## Deployment Steps

### Step 1: Environment Identification
Identify your database platform and installation type:

- **New Installation (Default environment)**: Use scripts 01 or 02
- **Existing Installation (Update environment)**: Use scripts 03 or 04
- **Database Platform**: Oracle or SQL Server

### Step 2: Pre-Deployment Validation
```sql
-- Check current configuration (Oracle example)
SELECT NC_RPT_TYPE, SHOW_REPORT_TITLE, REPORT_TITLE, BUSINESS_UNIT
FROM NC_PROCESS_REPORT 
WHERE NC_RPT_TYPE = 'SUPPLIER' AND BUSINESS_UNIT = 'PRD';

-- Verify mapping exists
SELECT NC_TYPE, NC_RPT_TYPE, BUSINESS_UNIT 
FROM NC_TYPE_RPT_TYPE_REL 
WHERE NC_TYPE = 'RI' AND BUSINESS_UNIT = 'PRD';
```

### Step 3: Deploy Fix Script

#### For Oracle Environments:
```bash
# Existing installations
sqlplus user/password@database @03_UPDATE_ENVIRONMENT_ORACLE_FIX.sql

# New installations  
sqlplus user/password@database @01_ORACLE_DEFAULT_FIX.sql
```

#### For SQL Server Environments:
```bash
# Existing installations
sqlcmd -S server -d database -i 04_UPDATE_ENVIRONMENT_SQLSERVER_FIX.sql

# New installations
sqlcmd -S server -d database -i 02_SQLSERVER_DEFAULT_FIX.sql
```

### Step 4: Post-Deployment Validation
```bash
# Run validation script (Oracle example)
sqlplus user/password@database @TEST_VALIDATION_ORACLE.sql
```

### Step 5: User Acceptance Testing
1. **Generate NCR (RI) Report**: Create a test NCR report with RI NC Type
2. **Verify Title Display**: Confirm report title "Nonconformance Report (Receiving Inspection)" appears
3. **Verify Disposition**: Confirm disposition section displays (if data exists)
4. **Regression Test**: Generate other report types to ensure no impact

## Expected Results

### Before Fix:
- NCR (RI) reports show no title
- Report configuration shows: `SHOW_REPORT_TITLE = 'F'`, `REPORT_TITLE = NULL`

### After Fix:
- NCR (RI) reports display title: "Nonconformance Report (Receiving Inspection)"
- Report configuration shows: `SHOW_REPORT_TITLE = 'T'`, `REPORT_TITLE = 'Nonconformance Report (Receiving Inspection)'`

## Rollback Procedure (If Required)

### Immediate Rollback:
```bash
# Oracle
sqlplus user/password@database @ROLLBACK_01_ORACLE_RESTORE_ORIGINAL.sql

# SQL Server  
sqlcmd -S server -d database -i ROLLBACK_02_SQLSERVER_RESTORE_ORIGINAL.sql
```

### Rollback Validation:
- Verify `SHOW_REPORT_TITLE = 'F'` and `REPORT_TITLE = NULL`
- Test NCR (RI) report generation (title should not appear)

## Troubleshooting

### Issue: Script fails with "SUPPLIER report type not found"
**Solution**: This indicates database may have custom configuration. Contact development team.

### Issue: Multiple SUPPLIER records found
**Solution**: Review business unit configuration. May need to update script for specific business units.

### Issue: Fix appears successful but reports still don't show title
**Possible Causes**:
1. Application cache may need clearing
2. Report generation service may need restart  
3. Custom business logic overriding configuration
4. Browser cache in web applications

**Investigation Steps**:
1. Check application logs for errors
2. Verify database changes are committed
3. Test with fresh browser session/clear cache
4. Restart report generation services if applicable

## Monitoring

### Post-Deployment Monitoring (First 24 hours):
- [ ] Monitor error logs for report generation issues
- [ ] Track report generation performance metrics
- [ ] Monitor database performance impact
- [ ] Collect user feedback on report display

### Success Criteria:
- [ ] NCR (RI) reports display titles correctly
- [ ] No increase in report generation errors
- [ ] No performance degradation
- [ ] No user complaints about other report types

## Support Contact

For deployment issues or questions:
- **Development Team**: [Contact Information]
- **Database Administration**: [Contact Information]  
- **Application Support**: [Contact Information]

## Change Record

| Date | Version | Changes | Author |
|------|---------|---------|--------|
| 2025-08-11 | 1.0 | Initial deployment package | Agent 1 - Database Configuration Analysis Expert |

---

**IMPORTANT**: This is a low-risk configuration change that does not require application restart. However, always follow your organization's change management procedures and perform thorough testing before production deployment.