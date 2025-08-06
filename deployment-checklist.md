# RI Master Skip Lot Audit Trail - Production Deployment Checklist

**Release Version**: Skip Lot Audit Trail Fixes
**Deployment Date**: [TO BE FILLED]
**Deployed By**: [TO BE FILLED]
**Environment**: Production

## Pre-Deployment Requirements

### 1. Environment Preparation
- [ ] **Database Backup**: Full database backup completed and verified
  - Backup location: [TO BE SPECIFIED]
  - Backup verification: [TO BE COMPLETED]
  - Backup size: [TO BE RECORDED]
  - Estimated restore time: [TO BE ESTIMATED]

- [ ] **Application Backup**: Current application files backed up
  - Server-side backup: TipQAServices, TipQADataModel, TipQAWeb
  - Client-side backup: Complete client application
  - Configuration files: All configuration backed up

- [ ] **Deployment Window**: Confirmed maintenance window
  - Start time: [TO BE SCHEDULED]
  - Duration estimate: 2-4 hours
  - End time: [TO BE SCHEDULED]
  - Rollback deadline: [TO BE SET]

### 2. Pre-Deployment Verification
- [ ] **Test Environment Validation**: All fixes tested and validated in staging
  - Bug 1 testing: Receipt processing creating RI_SKIP_LOT_HIST records ✓
  - Bug 2 testing: UI showing correct revision from history table ✓
  - Bug 3 testing: Initial records with populated audit fields ✓

- [ ] **Dependencies Check**:
  - [ ] Database version compatibility verified
  - [ ] Application server version compatibility verified
  - [ ] No conflicting database locks or processes
  - [ ] All dependent systems notified of maintenance

- [ ] **Team Readiness**:
  - [ ] Deployment team available
  - [ ] Database administrator on standby
  - [ ] Business stakeholders notified
  - [ ] Support team briefed on changes

## Deployment Sequence

### Phase 1: Database Layer Changes (15-20 minutes)
**Component**: TipQADataModel - RiMasterDAO.java

#### Step 1.1: RiMasterDAO.java Update (Bug 3 Fix)
- [ ] **File**: `/code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dao/RiMasterDAO.java`
- [ ] **Change**: Lines 143-146 - Add skipDateMod and skipWhoMod initialization
- [ ] **Validation**: 
  ```sql
  -- Verify RI_SKIP_LOT_HIST records have populated audit fields
  SELECT COUNT(*) FROM RI_SKIP_LOT_HIST WHERE DATE_MODIFIED IS NULL OR WHO_MODIFIED IS NULL;
  ```
- [ ] **Expected Result**: No NULL audit fields in new records

### Phase 2: Service Layer Changes (15-20 minutes) 
**Component**: TipQAServices - ReceivingInspectionService.java

#### Step 2.1: ReceivingInspectionService.java Update (Bug 1 Fix)
- [ ] **File**: `/code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/ReceivingInspectionService.java`
- [ ] **Changes**: 
  - Line 6759: Replace `session.save(riMaster)` with `riMasterDAO.saveRiMaster(session, riMaster, userInfo.getLoginId())`
  - Line 6772: Replace `session.save(riMaster)` with `riMasterDAO.saveRiMaster(session, riMaster, userInfo.getLoginId())`
- [ ] **Validation**:
  ```sql
  -- Monitor RI_SKIP_LOT_HIST record creation during receipt processing
  SELECT COUNT(*) FROM RI_SKIP_LOT_HIST WHERE DATE_MODIFIED >= SYSDATE - 1/24;
  ```

### Phase 3: Backend Integration Changes (20-30 minutes)
**Component**: Backend DTO/Service modifications for UI revision display

#### Step 3.1: RiMasterQueryResultRecordDTO Enhancement
- [ ] **Add field**: `skipLotHistRevision` to carry RI_SKIP_LOT_HIST revision
- [ ] **Update**: RiMasterDAO.getRiMasterQueryResultList() to join with RI_SKIP_LOT_HIST
- [ ] **Modify**: Service layer to populate the new field

#### Step 3.2: Service Layer Integration
- [ ] **Update**: Query logic to fetch max revision from RI_SKIP_LOT_HIST
- [ ] **Test**: DTO population with correct revision values

### Phase 4: UI Layer Changes (10-15 minutes)
**Component**: Client Application - riMasterRelationSkipLot.html

#### Step 4.1: UI Template Update (Bug 2 Fix)
- [ ] **File**: `/code/client/src/sm_client/app/components/riAdministration/riMasterRelation/riMasterRelationSkipLot/riMasterRelationSkipLot.html`
- [ ] **Change**: Line 137 - Replace `[ngModel]="domain.record.skipRev"` with `[ngModel]="domain.record.skipLotHistRevision"`
- [ ] **Validation**: UI displays revision from RI_SKIP_LOT_HIST table, not RI_MASTER.SKIP_REV

### Phase 5: Application Restart and Verification (15-20 minutes)
- [ ] **Application Server Restart**: Clean restart of application server
- [ ] **Database Connection Verification**: Confirm all connections established
- [ ] **Log Monitoring**: Monitor application logs for errors
- [ ] **Service Health Check**: Verify all services responding

## Post-Deployment Validation

### Critical Function Testing
- [ ] **Test 1 - Receipt Processing (Bug 1)**:
  - Process a receipt that triggers skip lot reset
  - Verify RI_SKIP_LOT_HIST records created
  - Check audit trail completeness

- [ ] **Test 2 - UI Revision Display (Bug 2)**:
  - Create new RI Master with skip lot enabled
  - Verify revision shows as 1 
  - Process receipts - verify revision stays at 1
  - Manually edit skip lot tab - verify revision increments
  - Process more receipts - verify revision stays constant

- [ ] **Test 3 - Initial Record Audit Fields (Bug 3)**:
  - Create new RI Master with skip lot enabled
  - Verify initial RI_SKIP_LOT_HIST has populated DATE_MODIFIED and WHO_MODIFIED

### System Integration Testing
- [ ] **Database Performance**: Query performance within acceptable limits
- [ ] **Application Performance**: No degradation in response times
- [ ] **Memory Usage**: Application memory usage normal
- [ ] **Error Monitoring**: No new error patterns in logs

## Success Criteria
- [ ] All three bug fixes functioning as specified
- [ ] No system errors or exceptions
- [ ] Performance within acceptable parameters
- [ ] Audit trail records created correctly
- [ ] UI displays correct revision values
- [ ] No data corruption or loss

## Go/No-Go Decision Point
**Time**: [1 hour after deployment completion]
**Decision Maker**: [TO BE DESIGNATED]

### Go Criteria (Continue with deployment)
- All success criteria met
- No critical issues identified
- Performance acceptable
- Business stakeholder approval

### No-Go Criteria (Initiate rollback)
- Any critical functionality broken
- Data corruption detected
- Performance severely degraded
- Business stakeholder rejection

## Communication Plan
- [ ] **Start**: Notify all stakeholders deployment has begun
- [ ] **Milestone Updates**: Update every 30 minutes during deployment
- [ ] **Completion**: Notify successful completion or rollback initiation
- [ ] **Issue Escalation**: Clear escalation path defined

---
**Prepared by**: Agent 6 - Production Deployment Safety Agent
**Document Version**: 1.0
**Last Updated**: 2025-08-06