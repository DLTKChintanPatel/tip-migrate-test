# API Documentation — TipQA

## API Style
**REST** with JSON payloads. Unusual convention: most endpoints use `PUT` for all operations (including reads), rather than the standard GET/POST/PUT/DELETE split.

**Base URL Pattern:** `/{Domain}/{Operation}` or `/{domain}/{operation}`

**Content-Type:** `application/json`  
**Auth:** Session-based (Spring Security + Spring Session JDBC), JWT likely injected by `interceptorService`

---

## Authentication Endpoints

| Method | Path | Description |
|---|---|---|
| POST | /login | Authenticate user (LDAP or local) |
| POST | /logout | Invalidate session |
| GET | /session | Validate current session |

---

## Nonconformance (NC) Endpoints

| Method | Path | Description |
|---|---|---|
| PUT | /Nonconformances/Create | Create a new NC record |
| PUT | /Nonconformances/Update | Update an existing NC |
| PUT | /Nonconformances/Get | Retrieve NC by ID |
| PUT | /Nonconformances/Lock | Lock NC for exclusive editing |
| PUT | /Nonconformances/Unlock | Release edit lock |
| PUT | /Nonconformances/ProcessToNextStatus | Advance NC workflow state |
| PUT | /Nonconformances/DefectCodes | Retrieve available defect codes |
| PUT | /Nonconformances/DispositionCodes | Retrieve disposition options |
| PUT | /nc/createOrUpdate | Upsert NC record |
| PUT | /nc/holdOrRelease | Toggle hold status on NC |
| PUT | /nc/reverse | Reverse an NC operation |
| PUT | /reverseNonconformance | Full NC reversal workflow |
| PUT | /appendToNonconformance | Append data to existing NC |
| PUT | /nc/validateNcWorkFlow | Validate workflow transition rules |

---

## Corrective Action (CA) Endpoints

| Method | Path | Description |
|---|---|---|
| PUT | /CorrectiveActions/Create | Create a new CA |
| PUT | /CorrectiveActions/Update | Update a CA |
| PUT | /CorrectiveActions/Get | Retrieve CA by ID |
| PUT | /CorrectiveActions/Lock | Lock CA for editing |
| PUT | /CorrectiveActions/ProcessToNextStatus | Advance CA workflow |
| PUT | /ca/createOrUpdate | Upsert CA record |
| PUT | /ca/actionItems | Manage CA action items |
| PUT | /ca/effectiveness | Record effectiveness check |

---

## Common Endpoint Patterns (Applies to Most Domains)

Each business domain (CH, AM, APQ, CM, FME, RSK, RI, IP, SR, GT, DM, ASSET, TCM, SFE) follows this pattern:

| Method | Path | Description |
|---|---|---|
| PUT | /{Domain}/Create | Create record |
| PUT | /{Domain}/Update | Update record |
| PUT | /{Domain}/Get | Retrieve record |
| PUT | /{Domain}/List | List/search records |
| PUT | /{Domain}/Lock | Acquire edit lock |
| PUT | /{Domain}/Unlock | Release edit lock |
| PUT | /{Domain}/ProcessToNextStatus | Workflow state transition |
| PUT | /{Domain}/Close | Close/finalize record |
| PUT | /{Domain}/Void | Void a record |

---

## Configuration & Reference Data Endpoints

| Method | Path | Description |
|---|---|---|
| PUT | /NcType/List | List NC type configurations |
| PUT | /NcType/Save | Save NC type setup |
| PUT | /CaType/List | List CA type configurations |
| PUT | /CaType/Save | Save CA type setup |
| PUT | /ApprovalGroup/List | List approval groups |
| PUT | /ApprovalGroup/Save | Save approval group |
| PUT | /ConditionalFormat/List | List conditional formatting rules |
| PUT | /ConditionalFormat/Save | Save conditional rule |
| PUT | /NotificationTemplate/List | List notification templates |
| PUT | /NotificationTemplate/Save | Save notification template |
| PUT | /CommonCode/List | List common reference codes |

---

## Master Data Endpoints

| Method | Path | Description |
|---|---|---|
| PUT | /Customer/List | Search customers |
| PUT | /Customer/Get | Get customer details |
| PUT | /Supplier/List | Search suppliers |
| PUT | /Supplier/Get | Get supplier details |
| PUT | /ItemMaster/List | Search parts/items |
| PUT | /ItemMaster/Get | Get item details |
| PUT | /BusinessUnit/List | Get business unit hierarchy |
| PUT | /Department/List | Get department structure |

---

## Reporting & Analytics Endpoints

| Method | Path | Description |
|---|---|---|
| PUT | /Dashboard/Data | Retrieve KPI dashboard data |
| PUT | /Query/Execute | Execute dynamic query |
| PUT | /Query/Save | Save a custom query |
| PUT | /{Domain}Report/Generate | Generate domain process report |
| PUT | /EmailReport/Send | Trigger report email distribution |

---

## System / Administrative Endpoints

| Method | Path | Description |
|---|---|---|
| GET | /health | Application health check |
| GET | /version | Build/version information |
| PUT | /AuditTrail/Get | Retrieve change audit trail |
| PUT | /RecordLock/Check | Check if record is locked |
| PUT | /UserSettings/Get | Get user preferences |
| PUT | /UserSettings/Save | Save user preferences |

---

## AI Assistant (DELA) Endpoints

| Method | Path | Description |
|---|---|---|
| POST | /dela/chat | Send message to DELA AI assistant |
| GET | /dela/history | Retrieve conversation history |

---

## Request/Response DTO Pattern

### Standard Request DTO
```json
{
  "recordId": 12345,
  "companyId": "TIPCO",
  "userId": "jsmith",
  "pageNumber": 1,
  "pageSize": 50,
  "sortField": "recordDate",
  "sortOrder": "DESC",
  "filters": { ... }
}
```

### Standard Response DTO
```json
{
  "success": true,
  "errorMessage": null,
  "data": { ... },
  "totalCount": 100,
  "pageNumber": 1,
  "pageSize": 50
}
```

### Record Lock Pattern
```json
{
  "recordId": 12345,
  "lockedBy": "jsmith",
  "lockedAt": "2026-04-23T10:00:00Z",
  "lockToken": "abc123"
}
```

---

## Notes
- The near-universal use of `PUT` for reads is an existing convention in this codebase — do not change without coordinating with the frontend team.
- Record locking is optimistic; controllers check lock ownership before allowing mutations.
- Multi-company support is embedded in most DTOs via `companyId`.
- Data segment security filters records at the DAO layer based on the user's `AcIds` configuration.
