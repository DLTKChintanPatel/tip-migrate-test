# RI Master Skip Lot Audit Trail - Deployment Sequence and Dependencies

**Document Version**: 1.0  
**Last Updated**: 2025-08-06
**Deployment Type**: Coordinated Multi-Component Release

## Executive Summary
This document defines the precise deployment sequence, component dependencies, and coordination requirements for the RI Master Skip Lot Audit Trail fixes. The deployment involves three coordinated changes across database, service, and UI layers that must be deployed in the correct order to maintain system integrity.

## Component Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Client/UI     │    │  Service Layer  │    │   Data Layer    │
│                 │    │                 │    │                 │
│ riMasterRelation│◄───┤ReceivingInspec- │◄───┤   RiMasterDAO   │
│ SkipLot.html    │    │tionService.java │    │      .java      │
│                 │    │                 │    │                 │
│ (Bug 2 Fix)     │    │   (Bug 1 Fix)   │    │   (Bug 3 Fix)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         └───────── DTO/Service Integration ──────────────┘
              (Backend data mapping for UI)
```

## Deployment Dependencies Matrix

| Component | Depends On | Dependency Type | Failure Impact |
|-----------|------------|----------------|----------------|
| RiMasterDAO (Bug 3) | None | Independent | Low - Affects new records only |
| ReceivingInspectionService (Bug 1) | RiMasterDAO deployed | Runtime | High - Service calls will fail |
| DTO/Service Integration | RiMasterDAO, Service | Data Structure | Medium - UI data issues |
| UI Template (Bug 2) | DTO Integration | Data Binding | Medium - Display issues |

## Critical Deployment Sequence

### Phase 1: Foundation Layer (Database/DAO)
**Duration**: 15-20 minutes  
**Risk Level**: Low  
**Rollback Independence**: Yes

#### 1.1 RiMasterDAO.java Deployment (Bug 3 Fix)
- **Component**: `TipQADataModel`
- **File**: `/code/server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/dao/RiMasterDAO.java`
- **Change**: Lines 143-146 - Add `skipDateMod` and `skipWhoMod` initialization
- **Dependencies**: None
- **Validation**: New RI Master records create RI_SKIP_LOT_HIST with populated audit fields

**Deployment Steps**:
1. Backup current RiMasterDAO.java
2. Deploy updated file
3. Restart TipQADataModel module (if applicable)
4. Test new record creation
5. Validate audit field population

**Success Criteria**:
- [ ] File deploys without compilation errors
- [ ] New skip lot enabled RI Masters create history records with DATE_MODIFIED and WHO_MODIFIED
- [ ] No impact on existing functionality

### Phase 2: Service Layer (Application Services)  
**Duration**: 20-25 minutes
**Risk Level**: Medium
**Rollback Independence**: Yes (if Phase 1 succeeds)

#### 2.1 ReceivingInspectionService.java Deployment (Bug 1 Fix)
- **Component**: `TipQAServices`
- **File**: `/code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/ReceivingInspectionService.java`
- **Changes**: 
  - Line 6759: `session.save(riMaster)` → `riMasterDAO.saveRiMaster(session, riMaster, userInfo.getLoginId())`
  - Line 6772: `session.save(riMaster)` → `riMasterDAO.saveRiMaster(session, riMaster, userInfo.getLoginId())`
- **Dependencies**: Phase 1 (RiMasterDAO) must be completed
- **Validation**: Receipt processing creates RI_SKIP_LOT_HIST records

**Deployment Steps**:
1. Verify Phase 1 completion
2. Backup current ReceivingInspectionService.java
3. Deploy updated file  
4. Restart TipQAServices module
5. Test receipt processing workflow
6. Validate audit trail creation

**Success Criteria**:
- [ ] Service compiles and starts successfully
- [ ] Receipt processing triggers DAO methods instead of direct session.save()
- [ ] RI_SKIP_LOT_HIST records created during receipt operations
- [ ] No performance degradation

### Phase 3: Backend Integration (DTO/Service Enhancement)
**Duration**: 25-30 minutes  
**Risk Level**: Medium-High
**Rollback Independence**: No (UI depends on this)

#### 3.1 RiMasterQueryResultRecordDTO Enhancement
- **Component**: Data Transfer Object
- **Changes**: Add `skipLotHistRevision` field
- **Dependencies**: Phase 1 and 2 must be stable

#### 3.2 DAO Query Enhancement  
- **Component**: `RiMasterDAO`
- **Changes**: Enhance `getRiMasterQueryResultList()` to join with RI_SKIP_LOT_HIST
- **Dependencies**: Phase 1 deployed and stable

#### 3.3 Service Layer Integration
- **Component**: Service methods
- **Changes**: Populate `skipLotHistRevision` field from RI_SKIP_LOT_HIST.MAX(REVISION)

**Deployment Steps**:
1. Deploy DTO changes
2. Deploy DAO query enhancements  
3. Deploy service integration
4. Restart application services
5. Test API endpoints returning RI Master data
6. Validate skipLotHistRevision field population

**Success Criteria**:
- [ ] API responses include skipLotHistRevision field
- [ ] Field contains correct value from RI_SKIP_LOT_HIST
- [ ] Backward compatibility maintained
- [ ] No performance impact on queries

### Phase 4: UI Layer (Client Application)
**Duration**: 15-20 minutes
**Risk Level**: Low-Medium  
**Rollback Independence**: Yes

#### 4.1 UI Template Update (Bug 2 Fix)
- **Component**: `Client Application`
- **File**: `/code/client/src/sm_client/app/components/riAdministration/riMasterRelation/riMasterRelationSkipLot/riMasterRelationSkipLot.html`
- **Change**: Line 137 - `[ngModel]="domain.record.skipRev"` → `[ngModel]="domain.record.skipLotHistRevision"`
- **Dependencies**: Phase 3 must be completed and providing skipLotHistRevision data

**Deployment Steps**:
1. Verify Phase 3 API changes are live
2. Backup current HTML template
3. Deploy updated template
4. Clear browser caches
5. Rebuild/redeploy client application (if required)
6. Test UI revision display

**Success Criteria**:
- [ ] Skip Lot tab loads without errors
- [ ] Revision field displays value from RI_SKIP_LOT_HIST
- [ ] Revision remains stable during receipt processing  
- [ ] Manual skip lot edits increment revision correctly

### Phase 5: System Integration and Verification
**Duration**: 20-25 minutes
**Risk Level**: Low
**Rollback Independence**: N/A

#### 5.1 End-to-End Integration Test
- **Full workflow validation**: Create → Process → Display
- **Cross-component testing**: Database → Service → UI
- **Performance validation**: Within acceptable parameters

## Deployment Timing and Windows

### Recommended Deployment Schedule
- **Optimal Time**: Saturday 2:00 AM - 6:00 AM (low usage period)
- **Total Duration**: 95-120 minutes (including validation)
- **Rollback Window**: Until 6:00 AM Saturday
- **Go-Live**: Monday 8:00 AM (business hours)

### Phase Timing Breakdown
```
Phase 1 (DAO):           0:00 - 0:20    (20 min)
Phase 2 (Service):       0:20 - 0:45    (25 min)  
Phase 3 (Integration):   0:45 - 1:15    (30 min)
Phase 4 (UI):            1:15 - 1:35    (20 min)
Phase 5 (Validation):    1:35 - 2:00    (25 min)
```

## Risk Mitigation Strategies

### Inter-Phase Dependencies
1. **Phase 1 → 2**: Service calls DAO methods
   - **Risk**: Service fails if DAO not ready
   - **Mitigation**: Complete Phase 1 validation before proceeding

2. **Phase 2 → 3**: Service provides data for integration
   - **Risk**: Integration fails without service layer
   - **Mitigation**: Verify service stability and data flow

3. **Phase 3 → 4**: UI consumes integration data
   - **Risk**: UI shows errors if backend not ready
   - **Mitigation**: Test API endpoints before UI deployment

### Deployment Coordination
- **Database Team**: Phase 1 deployment and validation
- **Application Team**: Phase 2 & 3 deployment and testing  
- **Frontend Team**: Phase 4 deployment and UI testing
- **QA Team**: Phase 5 integration validation

## Rollback Decision Points

### Phase-Specific Rollback Triggers
1. **Phase 1**: DAO compilation errors, audit field issues
2. **Phase 2**: Service startup failures, performance degradation
3. **Phase 3**: API errors, data integration failures  
4. **Phase 4**: UI rendering errors, binding failures
5. **Phase 5**: End-to-end workflow failures

### Coordinated Rollback Procedure
```
Issue Detected → Stop Deployment → Assess Impact → Rollback Decision
     ↓               ↓                ↓              ↓
Phase N         Isolate         Component      Execute Rollback
Failed       Failing Phase     or Full        Sequence N→1
```

## Communication Protocol

### Stakeholder Updates
- **Every 15 minutes**: Progress update to deployment lead
- **Phase Completion**: Update to all stakeholders
- **Issue Detection**: Immediate escalation
- **Rollback Decision**: Emergency communication protocol

### Status Reporting Template
```
DEPLOYMENT UPDATE - [TIMESTAMP]
Phase: [1-5] - [PHASE NAME]
Status: [IN_PROGRESS | COMPLETED | FAILED]
Next Steps: [DESCRIPTION]
Issues: [NONE | DESCRIPTION]
ETA: [TIME ESTIMATE]
```

## Deployment Validation Gates

### Phase 1 Gate
- [ ] DAO compiles without errors
- [ ] New records create history with audit fields
- [ ] No impact on existing operations

### Phase 2 Gate  
- [ ] Service layer starts successfully
- [ ] Receipt processing creates audit records
- [ ] Performance within 110% of baseline

### Phase 3 Gate
- [ ] API responses include new field
- [ ] Data integrity maintained
- [ ] Query performance acceptable

### Phase 4 Gate
- [ ] UI renders without errors  
- [ ] Correct revision values displayed
- [ ] User interactions work properly

### Phase 5 Gate
- [ ] End-to-end workflow functional
- [ ] All three bug fixes verified
- [ ] System stable and performant

## Emergency Procedures

### Deployment Halt Conditions
- Any critical system error
- Data corruption detected
- Performance degradation >50%
- Multiple component failures
- Business stakeholder rejection

### Emergency Contacts
- **Deployment Manager**: [CONTACT]
- **Database Administrator**: [CONTACT]  
- **Application Lead**: [CONTACT]
- **Business Owner**: [CONTACT]
- **Infrastructure Team**: [CONTACT]

## Post-Deployment Monitoring

### First 24 Hours
- Continuous monitoring of audit trail creation
- Performance metric collection
- Error rate tracking
- User experience validation

### First Week  
- Daily validation script execution
- Trend analysis of system behavior
- User feedback collection
- Performance baseline establishment

---
**Document Owner**: Agent 6 - Production Deployment Safety Agent
**Approval Required**: Deployment Manager, Technical Lead
**Implementation Date**: [TO BE SCHEDULED]