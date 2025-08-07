# Service Layer LoginId Usage Mapping

## Executive Summary
This document provides a comprehensive analysis of loginId usage patterns in the TIP application's service layer, identifying security vulnerabilities and documenting business logic contexts where loginId is manipulated.

**Critical Finding:** The application shows a dangerous pattern where request-supplied loginId values are used in authorization decisions, creating potential for session hijacking and privilege escalation.

## 1. Service Layer Architecture Overview

### 1.1 Layered Architecture Pattern
```
Controllers → Services → DAOs → Database
     ↓
UserInfo (Session)
```

### 1.2 LoginId Flow Sources
1. **Session Context** (`UserInfo.getLoginId()`) - Secure
2. **Request DTOs** (`req.getLoginId()`) - Vulnerable
3. **Method Parameters** (`String loginId`) - Legacy

## 2. LoginId Usage Patterns Classification

### 2.1 Pattern A: Authentication & Access Control
**Purpose:** Validate user permissions and filter data based on user access rights

**Examples:**
```java
// ChangeManagementService.java:329
String cond = projectAccess.createProjectSQL("CM_RECORD.CM_PROJECT", 
    userInfo.getLoginId(), userInfo.getBusinessUnit(), true);

// AuditService.java:427  
String cond = projectAccess.createProjectSQL("AM_RECORD.PROJECT", 
    userInfo.getLoginId(), userInfo.getBusinessUnit(), true);

// AccessService.java - Security group validation
public List<String> getSecurityGroupList(String loginId, String businessUnit)
```

**Security Status:** ✅ SECURE - Uses session-based loginId

### 2.2 Pattern B: Audit Trail Management
**Purpose:** Track who performed actions for compliance and debugging

**Examples:**
```java
// ChangeManagementService.java:676
this.initializeOrUpdateCmRecord(cmRecordToSave, businessUnit, 
    userInfo.getLoginId(), req.isIsCreating());

// AuditService.java:602
amRecord.setWhoModified(userInfo.getLoginId());

// ComplaintHandlingService.java:3079
fetched.setWhoModified(userInfo.getLoginId());

// NonconformanceService.java:1245
nonconformanceRecord.setWhoModified(userInfo.getLoginId());
```

**Security Status:** ✅ SECURE - Uses session-based loginId

### 2.3 Pattern C: Assignment & Ownership Validation
**Purpose:** Validate task assignments and ownership for workflow control

**Examples:**
```java
// ChangeManagementService.java:1400-1406 - CRITICAL VULNERABILITY
if(req.getLoginId().equals(taskPlanFromReq.getAssignTo())){
    taskCanBeCompleted = true;
}else{
    List<GApprGroupsToLoginRel> apprGroupsToLoginRels = 
        gApprovalGroupDAO.getApprovalGroupToLoginRelList(
            Arrays.asList(taskPlanFromReq.getAssignTo()), businessUnitList);
    if(apprGroupsToLoginRels != null){
        taskCanBeCompleted = apprGroupsToLoginRels.stream()
            .anyMatch(apgRel -> apgRel.getLoginid().equals(req.getLoginId()));
    }
}

// AuditService.java:794 - Assignment with fallback
String assignedTo = isNullorEmpty(request.getAmRecord().getAssignedTo()) 
    ? userInfo.getLoginId() 
    : request.getAmRecord().getAssignedTo();
amRecord.setAssignedTo(assignedTo);
```

**Security Status:** ❌ VULNERABLE - Uses request-supplied loginId for authorization

### 2.4 Pattern D: Transaction Auditing
**Purpose:** Log transactions for regulatory compliance

**Examples:**
```java
// AssetManagementService.java:327
gTransactionAuditObj.setLoginId(loginId);
gTransactionAuditObj.setApplicationId(EnumTypes.APPLICATION_ID.HANDHELD_ASSET.toString());

// Various services - Parameter passing
HandHeldAssetManagementService.java:97:
loginRequestObj.setLoginId(req.getLoginId());
```

**Security Status:** ⚠️ MIXED - Some use session, others use request data

## 3. Controller to Service Mapping

### 3.1 Typical Controller Pattern
```java
// Example: NonconformanceController.java
@RequestMapping(value = "nonconformance/updateNonconformance", method = RequestMethod.PUT)
public NonconformanceDTO updateNonconformance(@RequestBody NonconformanceDTO aRequest) {
    NonconformanceDTO response = null;
    
    // Authorization check using session
    Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) 
        httpSession.getAttribute("menuAccessMap");
    String[] menuAccessMapValues = {"NonconformanceAccess"};
    
    try {
        if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, 
                menuAccessMapValues, menuAccessMap)) {
            if (aRequest != null && aRequest.validate()) {
                // Passes entire request DTO (including loginId) to service
                response = nonconformanceService.updateNonconformance(aRequest, null);
            }
        } else {
            throw new IllegalStateException("Unauthorized Access");
        }
    } catch (Throwable e) {
        // Error handling
    }
    return response;
}
```

### 3.2 Service Method Invocation Patterns
1. **DTO-based**: `service.method(requestDTO)` - Passes loginId in DTO
2. **Parameter-based**: `service.method(loginId, businessUnit, ...)` - Explicit parameters
3. **UserInfo-based**: Service accesses `userInfo.getLoginId()` internally

## 4. Critical Security Vulnerabilities

### 4.1 Primary Vulnerability: Request-Based Authorization
**Location:** `ChangeManagementService.java:1400-1406`

**Vulnerability Pattern:**
```java
// VULNERABLE: Uses request-supplied loginId for authorization
if(req.getLoginId().equals(taskPlanFromReq.getAssignTo())){
    taskCanBeCompleted = true;
}
```

**Risk:** High - Allows task completion authorization bypass

### 4.2 Secondary Vulnerabilities: DTO LoginId Assignment
**Pattern:** Services setting loginId from request data

**Examples:**
```java
// BusinessUnitService.java:1237
req.setLoginId(loginId);

// AttachmentsService.java:240  
aRequest.setLoginId(loginId);

// DMDocumentService.java:796
dmAttachReq.setLoginId(req.getLoginId());
```

**Risk:** Medium - Propagates potentially manipulated loginId values

## 5. Service Class Relationship Mapping

### 5.1 High-Risk Services (Use Request LoginId)
- **ChangeManagementService** - Task completion authorization
- **HandHeldAssetManagementService** - Transaction logging
- **DMDocumentService** - Document access control
- **AttachmentsService** - File access control

### 5.2 Medium-Risk Services (Mixed Usage)  
- **AuditService** - Mixed session/request patterns
- **ComplaintHandlingService** - Audit with occasional request usage
- **BusinessUnitService** - Parameter validation

### 5.3 Low-Risk Services (Session-Only)
- **NonconformanceService** - Primary uses userInfo.getLoginId()
- **AccessService** - Validation services
- **ApprovalGroupService** - Security group management

## 6. Business Logic Context Analysis

### 6.1 Workflow Control
LoginId is used to control workflow transitions:
- Task completion authorization
- Approval routing
- Assignment validation

### 6.2 Data Filtering
LoginId filters data based on user access:
- Project-based filtering
- Security group restrictions
- Business unit limitations

### 6.3 Compliance Tracking
LoginId ensures regulatory compliance:
- Audit trail requirements
- Change tracking
- Transaction logging

## 7. Recommended Security Fixes

### 7.1 Immediate Actions
1. **Replace request-based authorization** in ChangeManagementService
2. **Add validation** that request loginId matches session loginId
3. **Server-side population** of audit fields

### 7.2 Long-term Improvements
1. **Standardize on UserInfo** for all loginId access
2. **Remove loginId fields** from request DTOs where possible
3. **Implement request validation** middleware

## 8. Code Snippets by Usage Type

### 8.1 SECURE: Session-Based Usage
```java
// Audit trail pattern (RECOMMENDED)
amRecord.setWhoModified(userInfo.getLoginId());

// Access control pattern (RECOMMENDED)  
String cond = projectAccess.createProjectSQL("TABLE.PROJECT", 
    userInfo.getLoginId(), userInfo.getBusinessUnit(), true);
```

### 8.2 VULNERABLE: Request-Based Usage
```java
// Authorization vulnerability (NEEDS FIX)
if(req.getLoginId().equals(taskPlanFromReq.getAssigneTo())){
    taskCanBeCompleted = true;
}

// DTO propagation (NEEDS VALIDATION)
loginRequestObj.setLoginId(req.getLoginId());
```

## 9. Testing Recommendations

### 9.1 Security Tests Needed
1. **Session hijacking tests** - Verify request loginId validation
2. **Authorization bypass tests** - Test task completion with manipulated loginId
3. **Audit integrity tests** - Ensure audit trails use session loginId

### 9.2 Functional Tests
1. **Workflow tests** - Verify legitimate task completion still works
2. **Assignment tests** - Test proper assignment validation
3. **Access control tests** - Verify data filtering remains functional

---

## Conclusion

The TIP application's service layer shows a mixed security posture with critical vulnerabilities in authorization logic that accepts request-supplied loginId values. The primary security fix should focus on the ChangeManagementService task completion authorization pattern while maintaining the secure audit trail patterns already in place.

**Priority:** HIGH - The request-based authorization vulnerability could allow session hijacking and privilege escalation in production environments.