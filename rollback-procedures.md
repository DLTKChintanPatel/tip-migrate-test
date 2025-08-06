# RI Master Skip Lot Audit Trail - Rollback Procedures

**Document Version**: 1.0
**Last Updated**: 2025-08-06
**Emergency Contact**: [TO BE FILLED]

## Executive Summary
This document provides detailed rollback procedures for the RI Master Skip Lot Audit Trail fixes deployment. Rollback procedures are organized by component and can be executed independently or in combination based on the failure scenario.

## Rollback Decision Matrix

| Failure Scenario | Components to Rollback | Estimated Time | Risk Level |
|------------------|----------------------|---------------|------------|
| Database/DAO issues | DAO only | 15-20 min | Low |
| Service layer failures | DAO + Service | 25-35 min | Medium |
| UI display issues | UI only | 10-15 min | Low |
| Backend integration issues | DAO + Service + DTO | 35-45 min | Medium |
| Complete system failure | All components | 45-60 min | High |

## Pre-Rollback Checklist
- [ ] **Incident Documented**: Issue logged with timestamp and symptoms
- [ ] **Stakeholders Notified**: All relevant parties informed of rollback decision
- [ ] **Current State Captured**: 
  - Database state documented
  - Log files preserved
  - Error messages recorded
- [ ] **Rollback Team Assembled**: Required personnel available
- [ ] **Rollback Window Confirmed**: Maintenance window extended if needed

## Component-Specific Rollback Procedures

### 1. DAO Layer Rollback (TipQADataModel)
**Component**: RiMasterDAO.java
**Estimated Time**: 15-20 minutes
**Risk Level**: Low

#### 1.1 File Rollback
- [ ] **Backup Verification**: Confirm backup of RiMasterDAO.java exists
  ```bash
  # Verify backup file exists and is readable
  ls -la /backup/path/RiMasterDAO.java.backup
  ```

- [ ] **File Restoration**: Replace modified file with backup
  ```bash
  # Navigate to DAO directory
  cd /code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dao/
  
  # Create safety copy of current file
  cp RiMasterDAO.java RiMasterDAO.java.failed_deployment
  
  # Restore from backup
  cp /backup/path/RiMasterDAO.java.backup RiMasterDAO.java
  ```

- [ ] **Compilation Check**: Verify file compiles correctly
  ```bash
  # Compile the restored file
  javac -cp [classpath] RiMasterDAO.java
  ```

#### 1.2 Database State Verification
- [ ] **Check for Orphaned Records**: Verify no corrupted RI_SKIP_LOT_HIST records
  ```sql
  -- Check for records with NULL audit fields created during deployment
  SELECT COUNT(*) FROM RI_SKIP_LOT_HIST 
  WHERE (DATE_MODIFIED IS NULL OR WHO_MODIFIED IS NULL)
    AND DATE_MODIFIED >= [DEPLOYMENT_START_TIME];
  ```

- [ ] **Data Cleanup** (if needed):
  ```sql
  -- Remove any corrupted records created during failed deployment
  DELETE FROM RI_SKIP_LOT_HIST 
  WHERE (DATE_MODIFIED IS NULL OR WHO_MODIFIED IS NULL)
    AND DATE_MODIFIED >= [DEPLOYMENT_START_TIME];
  ```

### 2. Service Layer Rollback (TipQAServices)
**Component**: ReceivingInspectionService.java  
**Estimated Time**: 15-20 minutes
**Risk Level**: Low-Medium

#### 2.1 File Rollback
- [ ] **Service File Restoration**:
  ```bash
  cd /code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/
  
  # Safety backup of failed version
  cp ReceivingInspectionService.java ReceivingInspectionService.java.failed_deployment
  
  # Restore original version
  cp /backup/path/ReceivingInspectionService.java.backup ReceivingInspectionService.java
  ```

- [ ] **Service Compilation**:
  ```bash
  javac -cp [classpath] ReceivingInspectionService.java
  ```

#### 2.2 Service Integration Check
- [ ] **Dependency Verification**: Ensure service dependencies still valid
- [ ] **Method Signature Check**: Verify all method calls still compatible
- [ ] **Database Connection Test**: Confirm DAO connections working

### 3. UI Layer Rollback (Client Application)
**Component**: riMasterRelationSkipLot.html
**Estimated Time**: 10-15 minutes  
**Risk Level**: Low

#### 3.1 UI Template Rollback
- [ ] **Template File Restoration**:
  ```bash
  cd /code/client/src/sm_client/app/components/riAdministration/riMasterRelation/riMasterRelationSkipLot/
  
  # Backup failed version
  cp riMasterRelationSkipLot.html riMasterRelationSkipLot.html.failed_deployment
  
  # Restore original
  cp /backup/path/riMasterRelationSkipLot.html.backup riMasterRelationSkipLot.html
  ```

- [ ] **Client Build Verification**:
  ```bash
  # Rebuild client application
  cd /code/client
  npm run build
  ```

#### 3.2 UI Functionality Test
- [ ] **Template Render Test**: Verify page loads without errors
- [ ] **Data Binding Test**: Confirm UI displays skipRev values correctly
- [ ] **User Interface Test**: Test skip lot tab interaction

### 4. Backend DTO/Service Rollback
**Component**: Enhanced DTO and service modifications
**Estimated Time**: 20-25 minutes
**Risk Level**: Medium

#### 4.1 DTO Rollback
- [ ] **RiMasterQueryResultRecordDTO Restoration**:
  - Remove skipLotHistRevision field
  - Restore original constructor
  - Remove getter/setter methods

#### 4.2 Service Query Rollback  
- [ ] **DAO Query Restoration**:
  - Remove RI_SKIP_LOT_HIST joins
  - Restore original getRiMasterQueryResultList() method
  - Remove revision aggregation logic

- [ ] **Service Layer Cleanup**:
  - Remove skipLotHistRevision population logic
  - Restore original data mapping

### 5. Complete System Rollback
**All Components**
**Estimated Time**: 45-60 minutes
**Risk Level**: High

#### 5.1 Coordinated Rollback Sequence
1. **Application Shutdown** (5 minutes):
   - [ ] Graceful application server shutdown
   - [ ] Stop all related services
   - [ ] Verify no active user sessions

2. **Database Rollback** (15-20 minutes):
   - [ ] Execute DAO layer rollback procedures
   - [ ] Verify database consistency
   - [ ] Clean up any deployment artifacts

3. **Service Layer Rollback** (10-15 minutes):
   - [ ] Restore service files
   - [ ] Verify service compilation
   - [ ] Check service dependencies

4. **UI Rollback** (5-10 minutes):
   - [ ] Restore UI templates
   - [ ] Rebuild client application
   - [ ] Verify UI compilation

5. **Application Restart** (10-15 minutes):
   - [ ] Clean application server restart
   - [ ] Verify all services online
   - [ ] Confirm database connectivity
   - [ ] Monitor system logs

## Post-Rollback Validation

### Critical Functionality Tests
- [ ] **Receipt Processing Test**:
  ```sql
  -- Process a test receipt and verify behavior
  -- Should use session.save() directly (original behavior)
  ```

- [ ] **UI Display Test**:
  - Access Skip Lot tab
  - Verify revision displays from RI_MASTER.SKIP_REV
  - Confirm no JavaScript errors

- [ ] **Audit Trail Check**:
  - Verify system back to original audit trail behavior
  - Check no unexpected RI_SKIP_LOT_HIST records created

### System Health Verification  
- [ ] **Performance Check**: Response times within normal parameters
- [ ] **Error Monitoring**: No rollback-related errors in logs
- [ ] **Database Health**: All connections stable and performing normally
- [ ] **User Acceptance**: Stakeholder confirmation system functioning

## Rollback Completion Checklist
- [ ] **All affected components restored to original state**
- [ ] **System functionality verified through testing**  
- [ ] **Performance within acceptable parameters**
- [ ] **No data corruption or loss detected**
- [ ] **Stakeholders notified of rollback completion**
- [ ] **Post-incident review scheduled**

## Emergency Contacts
- **Database Administrator**: [CONTACT INFO]
- **Application Team Lead**: [CONTACT INFO]
- **Infrastructure Team**: [CONTACT INFO]
- **Business Stakeholder**: [CONTACT INFO]
- **On-Call Support**: [CONTACT INFO]

## Recovery Planning
After successful rollback:
1. **Root Cause Analysis**: Document what went wrong
2. **Fix Development**: Address issues identified during deployment
3. **Enhanced Testing**: Additional test scenarios based on failure
4. **Deployment Plan Revision**: Update deployment procedures
5. **Retry Planning**: Schedule redeployment with fixes

---
**Document Owner**: Agent 6 - Production Deployment Safety Agent
**Review Frequency**: After each deployment attempt
**Next Review Date**: [TO BE SET]