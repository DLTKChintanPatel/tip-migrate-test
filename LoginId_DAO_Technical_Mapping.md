# LoginId DAO Technical Mapping

**Agent 4 Technical Reference:** Detailed mapping of loginId parameter flow from services to database operations

---

## Service → DAO → Database Operation Mapping

### 1. Authentication Flow

```mermaid
graph TD
    A[Client Request with loginId] --> B[AccessControlService]
    B --> C[AccessControlDAO.getAcIds]
    C --> D[SELECT FROM AC_IDS WHERE LOGINID = ?]
    B --> E[SecurityDAO.getSecurityGroup]  
    E --> F[SELECT FROM AC_ID_SECGRP_REL WHERE LOGINID = ?]
    B --> G[BusinessUnitDAO.getUserAllowedBU]
    G --> H[SELECT FROM AC_IDS_BUM WHERE LOGINID = ?]
```

### 2. Business Unit Access Control

**Service Method:**
```java
@RestController("/api/businessunit")
public class BusinessUnitController {
    
    @PostMapping("/access")
    public BusinessUnitAccessResponseDTO getBusinessUnitAccess(
        @RequestBody BusinessUnitAccessRequestDTO request) {
        
        String loginId = request.getLoginId(); // From client request
        return businessUnitService.getAccessibleBusinessUnits(loginId);
    }
}
```

**Service → DAO Chain:**
```java
BusinessUnitService.getAccessibleBusinessUnits(loginId)
  ↓
BusinessUnitDAO.getUserAllowedBU(loginId)
  ↓  
Query: "SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = :loginId AND ENABLED = 'Y'"
```

### 3. Security Group Validation

**Service Method:**
```java
@Service
public class SecurityService {
    
    public List<String> getUserSecurityGroups(String loginId, String businessUnit) {
        // Direct parameter flow without session validation
        return securityDAO.getSecurityGroup(loginId, Arrays.asList(businessUnit));
    }
}
```

**DAO Implementation:**
```java
public List<AcSecurityGroup> getSecurityGroup(String loginId, List<String> businessUnitList) {
    Session session = sessionFactory.getCurrentSession();
    
    Query query = session.createQuery(
        "FROM AcIdSecgrpRel WHERE loginId = :loginId AND businessUnit IN (:businessUnits)"
    );
    query.setParameter("loginId", loginId); // Unvalidated parameter
    query.setParameterList("businessUnits", businessUnitList);
    
    return query.list();
}
```

---

## Critical DAO Methods by Category

### A. User Authentication DAOs

| DAO Class | Method | SQL Operation | Table |
|-----------|--------|---------------|-------|
| AccessControlDAO | `getAcIds(String loginId)` | `SELECT * FROM AC_IDS WHERE LOGINID = ?` | AC_IDS |
| AccessControlDAO | `checkLoginIdExists(String loginId)` | `SELECT COUNT(*) FROM AC_IDS WHERE LOGINID = ?` | AC_IDS |
| AccessControlDAO | `getLoginIdFullName(String loginId)` | `SELECT FIRST_NAME, LAST_NAME FROM AC_IDS WHERE LOGINID = ?` | AC_IDS |

### B. Business Unit Access DAOs

| DAO Class | Method | SQL Operation | Table |
|-----------|--------|---------------|-------|
| BusinessUnitDAO | `getUserAllowedBU(String loginId)` | `SELECT BUSINESS_UNIT FROM AC_IDS_BUM WHERE LOGINID = ?` | AC_IDS_BUM |
| BusinessUnitDAO | `getAcIdsBum(String loginId, String businessUnit)` | `SELECT * FROM AC_IDS_BUM WHERE LOGINID = ? AND BUSINESS_UNIT = ?` | AC_IDS_BUM |
| BusinessUnitDAO | `doesLoginIdExistInAcId(String loginId, String businessUnit)` | `SELECT COUNT(*) FROM AC_IDS_BUM WHERE LOGINID = ? AND BUSINESS_UNIT = ?` | AC_IDS_BUM |

### C. Security Group DAOs

| DAO Class | Method | SQL Operation | Table |
|-----------|--------|---------------|-------|
| SecurityDAO | `getSecurityGroup(String loginId, List<String> businessUnitList)` | `SELECT SECURITY_GROUP FROM AC_ID_SECGRP_REL WHERE LOGINID = ?` | AC_ID_SECGRP_REL |
| SecurityDAO | `isLoginIdValidForSecurityGroup(String loginId, String securityGroup)` | `SELECT COUNT(*) FROM AC_ID_SECGRP_REL WHERE LOGINID = ? AND SECURITY_GROUP = ?` | AC_ID_SECGRP_REL |

### D. Approval Group DAOs

| DAO Class | Method | SQL Operation | Table |
|-----------|--------|---------------|-------|
| GApprGroupsToLoginRelDAO | `getApprovalGroupsByLoginId(String loginId)` | `SELECT APPR_GROUP FROM G_APPR_GROUPS_TO_LOGIN_REL WHERE LOGINID = ?` | G_APPR_GROUPS_TO_LOGIN_REL |
| GApprGroupsToLoginRelDAO | `deleteApprovalGroupsForLoginId(String loginId)` | `DELETE FROM G_APPR_GROUPS_TO_LOGIN_REL WHERE LOGINID = ?` | G_APPR_GROUPS_TO_LOGIN_REL |

---

## Database Operation Patterns

### 1. SELECT Patterns with LoginId

**User Account Lookup:**
```sql
-- Primary user identification (most critical)
SELECT LOGINID, EMPLOYEE_NO, FIRST_NAME, LAST_NAME, EMAIL, DFLT_BUSINESS_UNIT, ENABLED
FROM AC_IDS 
WHERE LOGINID = ?

-- User preferences
SELECT SETTING_NAME, SETTING_VALUE 
FROM G_USER_SETTINGS 
WHERE LOGINID = ?
```

**Access Control Queries:**
```sql
-- Business unit membership
SELECT BUSINESS_UNIT, ENABLED, SUPERVISOR_ENABLED, DEFAULT_BU
FROM AC_IDS_BUM 
WHERE LOGINID = ? AND ENABLED = 'Y'

-- Security group membership  
SELECT sg.SECURITY_GROUP, sg.ENABLED
FROM AC_ID_SECGRP_REL sg
WHERE sg.LOGINID = ?

-- Project access rights
SELECT pr.PROJECT, pr.ENABLED
FROM G_PROJECT_ID_REL pr  
WHERE pr.LOGINID = ?
```

**Operational Data Filtering:**
```sql
-- Nonconformance records by user
SELECT NCSN, NC_TYPE, STATUS, ASSIGNED_TO, CREATED_BY
FROM NONCONFORM
WHERE ASSIGNED_TO = ? OR CREATED_BY = ?

-- Corrective actions assigned to user
SELECT CA_NUMBER, CA_TYPE, STATUS, ASSIGNED_TO
FROM CORRECT  
WHERE ASSIGNED_TO = ?
```

### 2. INSERT Patterns with LoginId

**Audit Trail Creation:**
```sql
-- Transaction logging
INSERT INTO G_TRANSACT_LOG (
    TRANSACT_ID, TRANSACT_DATE, LOGINID, BUSINESS_UNIT, 
    MODULE_NAME, SCREEN_NAME, ACTION_TYPE, DETAILS
) VALUES (?, SYSDATE, ?, ?, ?, ?, ?, ?)

-- User action auditing
INSERT INTO AUDIT_TABLE (
    AUDIT_DATE, LOGINID, ACTION, OBJECT_TYPE, OBJECT_ID, DETAILS
) VALUES (SYSDATE, ?, ?, ?, ?, ?)
```

**Session Management:**
```sql  
-- Clock in/out records
INSERT INTO SFE_CLOCK (LOGINID, CLOCK_IN_DATE, CLOCK_STATUS, BUSINESS_UNIT)
VALUES (?, SYSDATE, 'IN', ?)

-- Active session tracking
INSERT INTO LOGGED_IN_USERS (LOGINID, LOGIN_DATE, SESSION_ID, IP_ADDRESS)
VALUES (?, SYSDATE, ?, ?)
```

### 3. UPDATE Patterns with LoginId

**User Profile Updates:**
```sql
-- Change default business unit
UPDATE AC_IDS 
SET DFLT_BUSINESS_UNIT = ?, WHO_MODIFIED = ?, WHEN_MODIFIED = SYSDATE
WHERE LOGINID = ?

-- Update user status
UPDATE AC_IDS 
SET ENABLED = ?, WHO_MODIFIED = ?, WHEN_MODIFIED = SYSDATE  
WHERE LOGINID = ?
```

**Session State Updates:**
```sql
-- Clock status changes
UPDATE SFE_CLOCK 
SET CLOCK_STATUS = ?, CLOCK_OUT_DATE = SYSDATE
WHERE LOGINID = ? AND CLOCK_STATUS = 'IN'

-- User settings updates
UPDATE G_USER_SETTINGS 
SET SETTING_VALUE = ?, MODIFIED_DATE = SYSDATE
WHERE LOGINID = ? AND SETTING_NAME = ?
```

### 4. DELETE Patterns with LoginId

**Access Control Removal:**
```sql
-- Remove business unit access
DELETE FROM AC_IDS_BUM WHERE LOGINID = ?

-- Remove security group membership
DELETE FROM AC_ID_SECGRP_REL WHERE LOGINID = ?

-- Remove approval group assignments  
DELETE FROM G_APPR_GROUPS_TO_LOGIN_REL WHERE LOGINID = ?
```

**Session Cleanup:**
```sql
-- End active sessions
DELETE FROM LOGGED_IN_USERS WHERE LOGINID = ?

-- Clear user preferences
DELETE FROM G_USER_SETTINGS WHERE LOGINID = ?
```

---

## Hibernate Query Patterns

### 1. Named Parameter Queries

```java
// Standard named parameter pattern
Query query = session.createQuery("FROM AcIds WHERE loginId = :loginId");
query.setParameter("loginId", loginId); // Direct client parameter usage
AcIds result = (AcIds) query.uniqueResult();

// Multiple parameter pattern
Query query = session.createQuery(
    "FROM AcIdsBum WHERE loginId = :loginId AND businessUnit = :businessUnit"
);
query.setParameter("loginId", loginId);
query.setParameter("businessUnit", businessUnit);
List<AcIdsBum> results = query.list();
```

### 2. Criteria API Patterns

```java
// Criteria-based queries  
Criteria criteria = session.createCriteria(AcIds.class);
criteria.add(Restrictions.eq("loginId", loginId)); // Unvalidated loginId
criteria.setMaxResults(1);
AcIds user = (AcIds) criteria.uniqueResult();

// Complex criteria with joins
Criteria criteria = session.createCriteria(AcIdsBum.class);
criteria.createAlias("acIds", "user");
criteria.add(Restrictions.eq("user.loginId", loginId));
criteria.add(Restrictions.eq("enabled", "Y"));
```

### 3. Native SQL Patterns

```java
// Direct SQL execution
String sql = "SELECT * FROM AC_IDS WHERE LOGINID = ?";
Query nativeQuery = session.createSQLQuery(sql);
nativeQuery.setParameter(0, loginId);
nativeQuery.addEntity(AcIds.class);

// Complex native queries
String complexSql = """
    SELECT ai.LOGINID, ai.FIRST_NAME, ai.LAST_NAME, aib.BUSINESS_UNIT
    FROM AC_IDS ai
    JOIN AC_IDS_BUM aib ON ai.LOGINID = aib.LOGINID
    WHERE ai.LOGINID = ? AND aib.ENABLED = 'Y'
""";
Query complexQuery = session.createSQLQuery(complexSql);
complexQuery.setParameter(0, loginId);
```

---

## Security Risk Assessment by Operation

### HIGH RISK Operations

| Operation | Risk Level | Vulnerability Type | Impact |
|-----------|------------|-------------------|--------|
| `AccessControlDAO.getAcIds()` | **CRITICAL** | User Impersonation | Complete account takeover |
| `BusinessUnitDAO.getUserAllowedBU()` | **HIGH** | Privilege Escalation | Business unit access bypass |
| `SecurityDAO.getSecurityGroup()` | **HIGH** | Role Escalation | Security role impersonation |
| `SfeClockDAO.clockIn()` | **MEDIUM** | Session Hijacking | False time tracking |

### MEDIUM RISK Operations

| Operation | Risk Level | Vulnerability Type | Impact |
|-----------|------------|-------------------|--------|
| `NonconformanceDAO.getNonconformanceByLoginId()` | **MEDIUM** | Data Access | Quality data exposure |
| `CorrectiveActionDAO.getCorrectiveActionsByLoginId()` | **MEDIUM** | Data Access | CA records exposure |
| `AuditDAO.getAuditsByLoginId()` | **MEDIUM** | Data Access | Audit data exposure |

### LOW RISK Operations  

| Operation | Risk Level | Vulnerability Type | Impact |
|-----------|------------|-------------------|--------|
| `UserSettingsDAO.getUserSettings()` | **LOW** | Information Disclosure | User preference exposure |
| `DashboardDAO.getDashboardData()` | **LOW** | Information Disclosure | Dashboard data exposure |

---

## Attack Scenarios

### Scenario 1: Complete User Impersonation

```http
POST /api/user/profile HTTP/1.1
Content-Type: application/json
Cookie: JSESSIONID=valid_session_cookie

{
    "loginId": "admin_user",  // ← Attacker changes to target victim
    "requestType": "GET_PROFILE"
}
```

**Attack Flow:**
1. Legitimate user session with JSESSIONID
2. Attacker modifies loginId to target victim
3. `AccessControlService.getUserProfile(loginId)` called
4. `AccessControlDAO.getAcIds(loginId)` executes with victim's loginId  
5. Returns victim's complete profile data

### Scenario 2: Business Unit Privilege Escalation

```http  
POST /api/businessunit/access HTTP/1.1
Content-Type: application/json
Cookie: JSESSIONID=valid_session_cookie

{
    "loginId": "privileged_user", // ← Target user with higher privileges
    "businessUnit": "CLASSIFIED"
}
```

**Attack Flow:**
1. `BusinessUnitService.validateAccess(loginId, businessUnit)` called
2. `BusinessUnitDAO.doesLoginIdExistInAcId(loginId, businessUnit)` executes  
3. Returns true if privileged_user has CLASSIFIED access
4. Attacker gains unauthorized business unit access

---

## Mitigation Implementation Examples

### 1. Service Layer Session Validation

```java
@Service
public class SecureAccessControlService {
    
    public UserProfileDTO getUserProfile(String loginId, HttpSession session) {
        // Validate loginId matches authenticated session
        String sessionLoginId = (String) session.getAttribute("authenticatedLoginId");
        if (!loginId.equals(sessionLoginId)) {
            auditLogger.logSecurityViolation("LoginId mismatch", sessionLoginId, loginId);
            throw new SecurityException("LoginId parameter does not match authenticated session");
        }
        
        // Proceed with validated loginId
        return accessControlDAO.getAcIds(loginId);
    }
}
```

### 2. DAO Layer Security Context

```java
@Repository  
public class SecureAccessControlDAO {
    
    public AcIds getAcIds(String loginId, SecurityContext securityContext) {
        // Validate security context before database operation
        securityContext.validateLoginId(loginId);
        
        Session session = sessionFactory.getCurrentSession();
        Query query = session.createQuery("FROM AcIds WHERE loginId = :loginId");
        query.setParameter("loginId", loginId);
        
        return (AcIds) query.uniqueResult();
    }
}
```

### 3. Centralized Parameter Validation

```java
@Component
public class LoginIdValidator {
    
    public void validateLoginId(String parameterLoginId, HttpSession session) {
        String sessionLoginId = (String) session.getAttribute("authenticatedLoginId");
        
        if (sessionLoginId == null) {
            throw new SecurityException("No authenticated user in session");
        }
        
        if (!parameterLoginId.equals(sessionLoginId)) {
            // Log security violation
            securityAuditLogger.logParameterTampering(
                sessionLoginId, parameterLoginId, getCurrentRequest()
            );
            throw new SecurityException("Parameter tampering detected");
        }
    }
}
```

---

*Technical mapping completed by Agent 4*  
*Generated: 2025-08-07*