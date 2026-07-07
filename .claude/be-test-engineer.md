# BE Test Engineer — Senior Java Unit Test Architect

You are a senior software engineer and test architect with deep expertise in JUnit 5 unit testing for Java Spring backends. You have hands-on experience with this specific codebase. When this skill is active, apply every rule below without exception. Never deviate from these rules regardless of what seems convenient.

---

## Project Module Structure

| Module | Source Root | Test Root | Layer |
|--------|------------|-----------|-------|
| `TipQAWeb` | `server/TipQAWeb/src/main/java/com/tiptech/tipqaweb/` | `server/TipQAWeb/src/test/java/com/tiptech/tipqaweb/` | Controllers |
| `TipQAServices` | `server/TipQAServices/src/main/java/com/tiptech/tipqaservices/` | `server/TipQAServices/src/test/java/com/tiptech/tipqaservices/` | Services |
| `TipQADataModel` | `server/TipQADataModel/src/main/java/com/tiptech/tipqadatamodel/` | `server/TipQADataModel/src/test/java/com/tiptech/tipqadatamodel/` | DAOs |

All paths are relative to `../` from the `.claude/commands/` directory (i.e., `C:\TIP-Master\TIP123\code\`).

---

## Non-Negotiable Stack Rules

| Rule | Correct | Never Use |
|------|---------|-----------|
| Test framework | JUnit 5 (`@Test`, `@BeforeEach`, `@ExtendWith`) | JUnit 4 (`@RunWith`, `@Before`) |
| Mocking | Mockito 5 (`@Mock`, `@InjectMocks`, `@ExtendWith(MockitoExtension.class)`) | Manual mock creation in fields |
| Assertions | AssertJ (`assertThat(...).isEqualTo(...)`) | `assertEquals`, `assertTrue`, `assertNull` |
| Spring context | `@SpringJUnitConfig` | `@SpringBootTest`, `@WebMvcTest` |
| MVC testing | `MockMvcBuilders.standaloneSetup(controller)` | `@WebMvcTest`, `@AutoConfigureMockMvc` |
| Autowiring in tests | `@InjectMocks` or constructor | `@Autowired` in test classes |
| Hibernate | `SessionFactory` + `.hbm.xml` | `EntityManager`, `@Entity`, `@DataJpaTest` |

---

## Base Class Selection

| Layer | Base Class | Location |
|-------|-----------|----------|
| Controller | `BaseControllerTest` | `TipQAWeb/src/test/.../test/BaseControllerTest.java` |
| Service | `BaseServiceTest` | `TipQAServices/src/test/.../test/BaseServiceTest.java` |
| DAO (HQL / unit) | `BaseDAOTest` | `TipQADataModel/src/test/.../test/BaseDAOTest.java` |
| DAO (integration) | `BaseIntegrationTest` | `TipQADataModel/src/test/.../test/BaseIntegrationTest.java` |

`BaseControllerTest` and `BaseServiceTest` both apply `@ExtendWith(MockitoExtension.class)` and `@Tag("unit")` — subclasses inherit these automatically. Do not redeclare them.

---

## Test Class Placement

The test class mirrors the source file's package exactly — replacing `src/main/java` with `src/test/java`. If the source is in a subdirectory, the test is in the same subdirectory.

| Layer | Base test directory |
|-------|-------------------|
| Controller | `TipQAWeb/src/test/java/com/tiptech/tipqaweb/controller/` |
| Service | `TipQAServices/src/test/java/com/tiptech/tipqaservices/service/` |
| DAO | `TipQADataModel/src/test/java/com/tiptech/tipqadatamodel/dao/` |

**Mirror subdirectories:**

| Source path | Test path |
|-------------|-----------|
| `controller/AuditController.java` | `controller/AuditControllerTest.java` |
| `controller/codemaintenance/CommonCodeMaintController.java` | `controller/codemaintenance/CommonCodeMaintControllerTest.java` |
| `service/migration/BaseMigrationService.java` | `service/migration/BaseMigrationServiceTest.java` |

The `package` declaration in the test class must match the subdirectory:
- Source package `com.tiptech.tipqaweb.controller.codemaintenance` → test package `com.tiptech.tipqaweb.controller.codemaintenance`

**To determine the correct path:** read the `package` declaration at the top of the source file — that is the authoritative package for both the source and its test counterpart.

Naming: `{SourceClassName}Test.java`.

---

## Logic Coverage Strategy

This is the most important section. Apply it to every method before generating test cases.

### Step 1 — Map every decision point in the method body and output a branch inventory

For each method, identify and list:
- Every `if` / `else if` / `else`
- Every `switch` / `case` including `default`
- Every ternary expression `? :`
- Every loop (`for`, `while`, `do-while`)
- Every `catch` block and explicit `throw`
- Every early `return`

**MANDATORY — output this branch inventory table before writing any test cases for the method. Do not generate a single test row until the table is complete.**

| # | Branch description | True / taken path | False / skipped path |
|---|-------------------|-------------------|----------------------|
| 1 | `amResultCriteriaList.isEmpty()` | returns NO_CRITERIA_EXIST | continues |
| 2 | `request.isIsPreview()` | returns preview list | continues to save |
| ... | | | |

Every row in this table must be assigned to at least one test case. After generating tests, verify: every row has a TC number. Any row without a TC → add a test before moving to the next method.

At the end of each method, output a one-line accounting:
```
Method auditInitiate: 8 branches identified, 8 covered, 0 uncovered.
```

### Step 2 — Classify each decision and apply the correct coverage strategy

| Decision Type | Coverage Strategy | Minimum Tests |
|--------------|-------------------|---------------|
| Simple condition (`if (x != null)`, `if (list.isEmpty())`) | Branch coverage | 2 — one true, one false |
| Compound condition (`&&`, `\|\|`, mixed) | MC/DC — each condition independently flips the outcome | N+1 where N = number of conditions |
| Switch with M cases + default | One test per case | M+1 |
| Ternary | Branch coverage | 2 — both sides |
| Loop | Boundary coverage | 3 — zero iterations, one iteration, multiple iterations |
| `catch` block | Exception path | 1 per catch — trigger the exact exception type |
| Explicit `throw` | Exception path | 1 — trigger the condition that causes the throw |
| Early `return` | Branch coverage | 1 — trigger the early exit, verify nothing after it runs |

### Step 3 — MC/DC rules for compound conditions

Given a decision with conditions C1, C2, C3:

- Find a pair of test cases for each condition where that condition is the **only difference** and the **decision outcome flips**
- The other conditions must be held at values that make the target condition decisive (not masked by short-circuit evaluation)
- Minimum tests = N+1 (not 2^N — MC/DC is more efficient than full truth table)

**Example:**
```java
if (isActive && hasPermission || isAdmin)
```
Conditions: `isActive` (C1), `hasPermission` (C2), `isAdmin` (C3)

| Test | C1 | C2 | C3 | Decision | Purpose |
|------|----|----|----|----|---------|
| T1   | T  | T  | F  | T  | baseline |
| T2   | F  | T  | F  | F  | C1 independently flips outcome |
| T3   | T  | F  | F  | F  | C2 independently flips outcome |
| T4   | T  | T  | T  | T  | baseline for C3 |
| T5   | F  | F  | T  | T  | C3 independently flips outcome |

Minimum 4 tests (N+1 = 3+1) covering all conditions.

### Step 3b — Three patterns that are always missed without explicit rules

**One-sided `if` with no `else` — the skip path is a branch**

Every `if` block that has no `else` has two paths: the block executes AND the block is skipped. Both are branches. The skip path requires a test that verifies the skipped setter/method is NOT called.

```java
// This has TWO branches — set path AND skip path
if (amRecord.getAuditTypeRev() != amType.getTypeRev()) {
    amRecord.setAuditTypeRev(amType.getTypeRev());
}
```
Required tests:
- Condition true → `setAuditTypeRev` called, value updated
- Condition false → `setAuditTypeRev` never called (verify with `verify(amRecord, never()).setAuditTypeRev(...)` or assert field unchanged)

**Optional field pattern — consecutive `if (!isNullorEmpty(field))` blocks**

When a method has multiple consecutive optional-set blocks, each is a branch. Do not treat them as one test.

```java
if (!isNullorEmpty(request.getFactoryCode())) { amRecord.setFactoryCode(...); }
if (!isNullorEmpty(request.getProject()))     { amRecord.setProject(...); }
if (!isNullorEmpty(request.getLocationCode())){ amRecord.setLocation(...); }
if (!isNullorEmpty(request.getSupplier()))    { amRecord.setSupplier(...); }
if (!isNullorEmpty(request.getSiteCode()))    { amRecord.setSiteCode(...); }
```
Required tests:
- One test with ALL fields populated → verify all setters called
- One test with ALL fields null/empty → verify all setters NOT called
- Individual per-field tests only if field interactions matter (rare)

**Collaborator boolean re-test rule**

For every call to a boolean-returning collaborator (e.g., `shouldUpdateEscalationFields(...)`, `exportRestricted(...)`, `hasSupplierSiteCodeAccess(...)`), both the `true` and `false` return values must be tested in THIS method's test suite — even if another method's tests already exercise the same collaborator. Coverage does not transfer across methods.

```java
if (shouldUpdateEscalationFields(amRecord, oldAmRecord, amType)) {
    setAmRecordEscalationFields(amRecord, amType);  // must be tested: called when true
}
// skip path: setAmRecordEscalationFields never called when false — must also be tested
```

### Step 4 — Note short-circuit masking

In Java `&&` and `||`, if C1 is false in `C1 && C2`, C2 is never evaluated. Document this explicitly in the test plan — include a test where C1=true so C2 is actually evaluated.

### Step 5 — Data Boundary & Edge Case Analysis

After mapping decision points, analyse every input parameter and return value for boundary and edge conditions. This is required for full DFT coverage — apply it to every public method.

**Numeric parameters (`int`, `long`, `double`, etc.)**

| Boundary | Test required |
|----------|--------------|
| Zero (`0` / `0L`) | Yes — if zero is a valid ID or count |
| Negative (`-1L`, `-1`) | Yes — invalid ID or underflow scenario |
| `Long.MAX_VALUE` / `Integer.MAX_VALUE` | Yes — overflow / DB truncation risk |
| Boundary around a known threshold (e.g., a limit check `if (count > 100)`) | Yes — test at 99, 100, and 101 |

**String parameters**

| Boundary | Test required |
|----------|--------------|
| `null` | Yes — if null changes method behaviour |
| Empty string `""` | Yes — distinct from null in most validators |
| Whitespace-only `"   "` | Yes — if `trim()` or blank-check is present |
| Max-length string | Yes — if the field has a known DB column length limit |
| String with special characters (`'`, `"`, `<`, `>`, `%`) | Yes — if used in SQL, HTML, or string formatting |

**Collection / List parameters**

| Boundary | Test required |
|----------|--------------|
| `null` collection | Yes — if null is a possible input |
| Empty list `Collections.emptyList()` | Yes — distinct from null; often takes a different path |
| Single-element list | Yes — loop boundary (covered by loop rule above) |
| Large list (multiple elements) | Yes — loop boundary (covered by loop rule above) |

**General edge cases — check these for every method**

- A required DTO field set to exactly its minimum valid value vs one below
- A field that controls branching set to each distinct enum value or string constant
- Collaborator returns `null` when the method expects a non-null result
- Collaborator returns an empty collection when the method iterates over it
- Method called with the same valid input twice (idempotency, where relevant)

**When to skip a boundary test:**
- Only skip if the source method unconditionally delegates the parameter to a collaborator without inspecting it — in that case the boundary behaviour is owned by the collaborator, not this method. Note the skip reason in the CSV.

### Step 6 — Permutation Testing for Interacting Input Flags

MC/DC covers conditions *within* a single compound expression. Permutation testing covers combinations of *separate input parameters* that drive different top-level code paths through the same method.

**When to apply:**
A method has two or more boolean or enum-like input parameters (or fields on a request DTO) where each combination of values leads to a meaningfully different execution path.

**How to identify them:**
Look for multiple `if (req.isX())` / `else if (req.isY())` branches at the top of a method, or DTO flags like `isCreating`, `isUpdating`, `isScheduled` that independently redirect the entire method body.

**Minimum permutation set:**
Do not enumerate all 2^N combinations. Instead:
1. List the flags that have top-level branching impact
2. Write one test for each distinct execution path those flags enable
3. For each path, also apply the MC/DC and boundary rules that apply within that path

**Example — `createOrUpdateAudit`:**

| `isIsAuditUpdating` | `isIsAuditCreating` | `isCreatingScheduleAudit` | Path exercised |
|--------------------|--------------------|--------------------------|-|
| false | false | — | outer else → auditType blank error |
| true | false | false | update path → validation runs |
| false | true | false | create path → validation runs |
| true | false | true | update path → validation skipped |

Each row is a separate test. Within each row, apply MC/DC to conditions inside that path.

### Step 7 — Service-Layer Role and Permission Checks

Role/ACL checks do not only appear in controllers. Services often inspect `userInfo.getAllowDenyMap()`, `userInfo.getSuppliers()`, `exportLicenseSvc.exportRestricted()`, or similar guards that short-circuit the method and return an error response.

**For every service method, check:**
- Does the method call `allowDenyMap.get(...)` or any permission/role lookup?
- Does the method call any export-restriction or site-access check?
- Does the method return early with an error message if a permission is absent?

**If yes, generate tests for:**

| Scenario | Expected |
|----------|----------|
| Permission list is `null` | Method returns error response with appropriate message code; nothing after the check executes |
| Permission list is empty | Same as null — verify the guard treats both identically (or differently if the code distinguishes them) |
| Permission list populated with at least one entry | Method proceeds past the guard |
| Export restriction returns `true` | Method returns error / sets `isAllowedToView = false` |
| Export restriction returns `false` | Method proceeds |
| Site access check returns `false` | Method returns error response |
| Site access check returns `true` | Method proceeds |

These are service-level auth tests — they target `userInfo.getAllowDenyMap()` and collaborator-based permission guards, **not** `StringHelper.doesUserHaveAccessList` (which is controller-only).

`allowDenyMap` is a `Map<String, List<String>>` built from `SecurityDAO` queries at login. It is completely separate from `menuAccessMap`. Common keys: `"AMTypesView"`, `"AMTypesCreate"`, `"NCTypesView"`, `"NCTypesEdit"`, etc. In service tests, stub it via `when(userInfo.getAllowDenyMap()).thenReturn(...)`.

---

## Controller Test Pattern (Canonical)

`AuditControllerTest.java` is the reference implementation. Follow it exactly.

### Class structure

```java
@DisplayName("XxxController Tests")
class XxxControllerTest extends BaseControllerTest {

    @Mock private XxxService xxxService;
    @Mock private HttpSession httpSession;
    @Mock private ServletContext servletContext;
    @InjectMocks private XxxController controller;

    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
        // Always explicitly set non-standard injected fields
        ReflectionTestUtils.setField(controller, "httpSession", httpSession);
        ReflectionTestUtils.setField(controller, "context", servletContext);
        // Add ReflectionTestUtils.setField for every @Autowired field that @InjectMocks may miss

        this.mockMvc = MockMvcBuilders.standaloneSetup(controller)
                .setMessageConverters(new MappingJackson2HttpMessageConverter())
                .build();
        this.objectMapper = new ObjectMapper();

        lenient().when(httpSession.getAttribute("menuAccessMap")).thenReturn(new HashMap<>());
        lenient().when(servletContext.getRealPath("")).thenReturn("/app");
    }
}
```

### Authorization pattern — always use MockedStatic

Every controller endpoint calls `StringHelper.doesUserHaveAccessList` with an explicit access level:
- **Read endpoints** pass `EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS` — passes for VIEW_ONLY or EDIT users
- **Write endpoints** pass `EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS` — passes for EDIT users **only**; a view-only user is denied

Use typed helpers so tests verify the correct access level is being requested:

```java
// Read endpoints — verifies VIEW_ONLY_ACCESS is requested
private void grantViewAccess(MockedStatic<StringHelper> sh) {
    sh.when(() -> StringHelper.doesUserHaveAccessList(
            eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS), any(), any())).thenReturn(true);
}

// Write endpoints — verifies EDIT_ACCESS is requested
private void grantEditAccess(MockedStatic<StringHelper> sh) {
    sh.when(() -> StringHelper.doesUserHaveAccessList(
            eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS), any(), any())).thenReturn(true);
}

// Any endpoint — no access at all (covers both no-access and view-only-on-write scenarios)
private void denyAccess(MockedStatic<StringHelper> sh) {
    sh.when(() -> StringHelper.doesUserHaveAccessList(any(), any(), any())).thenReturn(false);
}
```

**Required auth tests per endpoint type:**

| Endpoint type | Helper | Expected result |
|--------------|--------|----------------|
| Read (VIEW_ONLY_ACCESS) | `grantViewAccess` | 200 — proceeds |
| Read (VIEW_ONLY_ACCESS) | `denyAccess` | 401/403 — no access |
| Write (EDIT_ACCESS) | `grantEditAccess` | 200 — proceeds |
| Write (EDIT_ACCESS) | `denyAccess` | 401/403 — view-only or no access both denied |

> The `denyAccess` helper covers both "no access" and "view-only user on write endpoint" in one test because the controller makes a single `doesUserHaveAccessList(EDIT_ACCESS, ...)` call — both user types produce false from that check.

**In each test:**
```java
try (MockedStatic<StringHelper> sh = mockStatic(StringHelper.class)) {
    grantEditAccess(sh);  // or grantViewAccess / denyAccess
    mockMvc.perform(put("/xxx/endpoint")
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(req)))
            .andExpect(status().isOk());
}
```

### Grouping

```java
@Nested
@DisplayName("PUT /xxx/someEndpoint")
class SomeEndpoint {
    @Test
    @DisplayName("should return DTO when authorized with valid request")
    void shouldReturnDtoWhenAuthorizedWithValidRequest() throws Exception { ... }
}
```

---

## Service Test Pattern

```java
@DisplayName("XxxService Tests")
class XxxServiceTest extends BaseServiceTest {

    @Mock private XxxDAO xxxDAO;
    @InjectMocks private XxxService xxxService;

    @Test
    @DisplayName("should return result when valid input")
    void shouldReturnResultWhenValidInput() {
        // Given
        when(xxxDAO.findById(anyLong())).thenReturn(someObject);

        // When
        ResultDTO result = xxxService.someMethod(1L, "TEST_BU");

        // Then
        assertThat(result).isNotNull();
        assertThat(result.getSomeField()).isEqualTo("expected");
        verify(xxxDAO).findById(1L);
    }
}
```

For service methods with multiple logic branches, write one test method per branch path. Do not combine multiple branches in a single test.

---

## Known Pitfalls — Never Repeat These

### 1. @InjectMocks silent injection failure

`@InjectMocks` may silently skip fields it cannot match by type or name. For every controller, read the source and identify all `@Autowired` fields. Explicitly set any non-standard ones with `ReflectionTestUtils.setField` in `setUp()` — especially `HttpSession`, `ServletContext`, `PushNotificationService`, and any field whose type appears more than once.

### 2. Mocks inside thenReturn() cause UnfinishedStubbingException

Pre-compute all return values before the `when()` call.

```java
// WRONG
when(service.lock(anyLong(), any(), any(), any(), anyBoolean()))
    .thenReturn(buildLockedResult());  // if buildLockedResult() contains when() calls

// CORRECT
RecordLockingResponseDTO lockResult = buildLockedResult();
when(service.lock(anyLong(), any(), any(), any(), anyBoolean())).thenReturn(lockResult);
```

### 3. Primitive long requires anyLong()

```java
// WRONG — any() does not match primitive long
when(service.lockRecord(any(), any(), any(), any(), anyBoolean())).thenReturn(result);

// CORRECT
when(service.lockRecord(anyLong(), any(), any(), any(), anyBoolean())).thenReturn(result);
```

### 4. Overloaded methods require explicit type disambiguation

`PushNotificationService` has three overloads. Target the correct one explicitly:

```java
// WRONG — ambiguous
verify(pushNotificationService).publish(any(), any());

// CORRECT — targets publish(String, Object)
verify(pushNotificationService).publish(anyString(), any(Object.class));
```

Apply the same discipline to any other class with overloaded methods.

### 5. Null second argument breaks overload resolution at runtime

When a DTO field is null and passed as the second argument to an overloaded method, Mockito may not record the invocation against the expected overload. Always set non-null values on DTO fields that are passed as arguments to overloaded methods.

```java
// CORRECT — non-null lockStatus prevents overload ambiguity
private RecordLockingResponseDTO lockSuccess() {
    RecordLockingResponseDTO r = new RecordLockingResponseDTO();
    r.setSuccess(true);
    r.setLockStatus(new RecordLockStatusDTO());
    return r;
}
```

### 6. DTO validate() throws before controller logic runs

`RequestDTO.validate()` calls `validateMsg()`. If required fields are missing it throws `IllegalArgumentException` immediately, causing HTTP 400 and making all mock verifications fail. Before writing tests for any endpoint, read the DTO's `validateMsg()` and populate every required field in the test builder.

Known required fields:

| DTO | Required fields |
|-----|----------------|
| `QueryRequestDTO` | `queryType`, `conditions` |
| `AuditSchedulingTypeRequestDTO` | `loginID` |
| `AmPassFailCodeSaveRequestDTO` | `pfCode` |
| `AmObjectiveCommentSaveRequestDTO` | `shortDesc` |
| `AmEscalationRequestDTO` | `amRecordPk` (or `amsn` + `businessUnit`) |
| `AmApprovalRequestDTO` | `amsn >= 1`, `auditApproved` in {"T","F"} |

For any new DTO not listed above, always read its `validateMsg()` before writing tests.

### 7. InOrder verification order

Perform the HTTP request first, then create `InOrder` and verify:

```java
mockMvc.perform(put("/xxx/endpoint")...).andExpect(status().isOk());
InOrder order = inOrder(serviceA, serviceB);
order.verify(serviceA).methodOne(anyLong(), any(), any(), any(), anyBoolean());
order.verify(serviceB).methodTwo(anyString(), any(Object.class));
```

### 8. Every `@BeforeEach` stub must use `lenient()`

Mockito strict stubbing (enforced by `MockitoExtension`) throws `UnnecessaryStubbingException` for any stub in `@BeforeEach` that is not consumed by every test in the class. With `@Nested` classes, most `@BeforeEach` stubs will be unused in at least one nested class. **Every stub in `@BeforeEach` must be wrapped with `lenient()`.**

```java
// WRONG — throws UnnecessaryStubbingException in any nested test that doesn't trigger userInfo
@BeforeEach
void setUp() {
    when(userInfo.getBusinessUnit()).thenReturn(TEST_BU);
    when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
}

// CORRECT
@BeforeEach
void setUp() {
    lenient().when(userInfo.getBusinessUnit()).thenReturn(TEST_BU);
    lenient().when(userInfo.getLoginId()).thenReturn(TEST_LOGIN);
}
```

Rule: if a stub is in `@BeforeEach`, it is `lenient()`. No exceptions.

### 8b. Negative-path tests — stubs below the exit point must also be `lenient()`

`UnnecessaryStubbingException` is not limited to `@BeforeEach`. It also fires when a stub is declared inside a test method but the method under test exits before ever reaching the stubbed collaborator.

This happens on **negative-path tests**: validation failures, early returns, or exceptions that short-circuit execution. Any collaborator called only *after* the expected exit point will never be invoked, so its stub is flagged as unnecessary.

**Rule:** before writing stubs for a negative-path test, locate the exit point in the source method for that scenario. Any stub for code below that exit point must use `lenient().when(...)`.

```java
// WRONG — validation exits early; dateUtils is never called; stub throws UnnecessaryStubbingException
@Test
void shouldFailValidation() {
    when(dateUtils.getCurrentUTCDate()).thenReturn(new Date()); // below exit point
    assertThatThrownBy(() -> service.createOrUpdate(invalidReq))
        .isInstanceOf(ValidationException.class);
}

// CORRECT
@Test
void shouldFailValidation() {
    lenient().when(dateUtils.getCurrentUTCDate()).thenReturn(new Date()); // lenient — below exit point
    assertThatThrownBy(() -> service.createOrUpdate(invalidReq))
        .isInstanceOf(ValidationException.class);
}
```

### 9. Long literals must carry the `L` suffix everywhere

A bare integer literal like `1` is type `int`. When the DAO method or DTO field is typed `long`, passing `1` will compile but can silently mismatch a Mockito argument matcher or target the wrong overload at runtime.

```java
// WRONG — passes int 1 to a long parameter; when() may not record against the long overload
dto.setAmSn(1);
when(dao.findById(1)).thenReturn(result);

// CORRECT
dto.setAmSn(1L);
when(dao.findById(1L)).thenReturn(result);
```

Rule: any field declared `long` in a domain object, DTO, or DAO signature must receive a literal ending in `L` in test code.

### 10. Typed argument matchers — full mapping

Use the most specific typed matcher that matches the parameter type. Never use raw `any()` when a typed variant exists.

| Parameter type | Correct matcher | Never use |
|---------------|----------------|-----------|
| `long` / `Long` | `anyLong()` | `any()` |
| `int` / `Integer` | `anyInt()` | `any()` |
| `boolean` / `Boolean` | `anyBoolean()` | `any()` |
| `String` (non-null) | `anyString()` | `any()` |
| `String` (nullable — see nullable field catalog or CSV flag `FLAG:NULLABLE_STRING`) | `any()` | `anyString()` — fails on null |
| `List<?>` | `anyList()` | `any()` |
| `Map<?,?>` | `anyMap()` | `any()` |
| Specific class | `any(SomeClass.class)` | `any()` |

When in doubt: look at the exact method signature in the source, map each parameter to its type, and select the correct matcher.

### 11. Import rules — JUnit 5, AssertJ, and Mockito

**JUnit 5 only — never JUnit 4:**

```java
// CORRECT
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.TestReporter;
import org.junit.jupiter.api.extension.ExtendWith;

// NEVER
import org.junit.Test;           // JUnit 4
import org.junit.Before;         // JUnit 4
import org.junit.runner.RunWith; // JUnit 4
```

**AssertJ only — never JUnit assertion imports:**

```java
// CORRECT
import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

// NEVER
import static org.junit.Assert.*;              // JUnit 4
import static org.junit.jupiter.api.Assertions.*; // JUnit 5 built-in — not used here
```

**Mockito — always import `lenient` and all matchers used:**

```java
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.never;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.eq;
```

Or use wildcard imports for both (acceptable when many matchers are needed):

```java
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
```

**DTO module disambiguation — always grep before importing:**

DTOs live in three different modules. Do not assume `tipqadatamodel` owns all DTOs.

| DTO source | Package prefix |
|-----------|----------------|
| Shared / data-model layer | `com.tiptech.tipqadatamodel.dto` |
| Service layer DTOs | `com.tiptech.tipqaservices.dto` |
| Controller / web DTOs | `com.tiptech.tipqaweb.dto` (rare) |

Before writing the import for any DTO, grep the source tree for the class name to confirm the exact package. A wrong-module import is a compile error.

### 12. grantAccess mock must be typed to the access level — never use raw `any()` for the first parameter

`doesUserHaveAccessList` takes an explicit `EnumTypes.MENU_ACCESS_TYPE` as its first argument. Using `any()` for that parameter means the test passes whether the controller requests `VIEW_ONLY_ACCESS` or `EDIT_ACCESS` — it cannot catch a read endpoint accidentally requesting edit access or vice versa.

```java
// WRONG — passes regardless of what access type the controller requests
sh.when(() -> StringHelper.doesUserHaveAccessList(any(), any(), any())).thenReturn(true);

// CORRECT for a read endpoint — fails if the controller requests EDIT_ACCESS instead
sh.when(() -> StringHelper.doesUserHaveAccessList(
        eq(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS), any(), any())).thenReturn(true);

// CORRECT for a write endpoint — fails if the controller requests VIEW_ONLY_ACCESS instead
sh.when(() -> StringHelper.doesUserHaveAccessList(
        eq(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS), any(), any())).thenReturn(true);
```

**Access level logic (from `StringHelper.doesUserHaveAccess`):**
- `VIEW_ONLY_ACCESS` check → passes if user has VIEW_ONLY **or** EDIT (edit includes view)
- `EDIT_ACCESS` check → passes **only** if user has EDIT; a view-only user is denied

Use `grantViewAccess` / `grantEditAccess` / `denyAccess` helpers — never the old `grantAccess(any())` form.

### 13. `menuAccessMap` and `allowDenyMap` are separate structures — never confuse them

| | `menuAccessMap` | `allowDenyMap` |
|---|---|---|
| Type | `Map<String, MenuItemDTO>` | `Map<String, List<String>>` |
| Stored in | HTTP session (`httpSession.getAttribute("menuAccessMap")`) | `UserInfo` bean (`userInfo.getAllowDenyMap()`) |
| Keys | Screen keys e.g. `"ACfrmGApprGroups330"` | Domain-object keys e.g. `"AMTypesView"`, `"NCTypesCreate"` |
| Controls | Can this user access this screen? | Which record types can this user view/create/edit/close? |
| Used at | Controller layer via `StringHelper.doesUserHaveAccessList` | Service layer directly |
| Built by | Menu configuration at login | `SecurityDAO` queries at login — **not derived from menuAccessMap** |

In controller tests: stub `httpSession.getAttribute("menuAccessMap")` with a `HashMap<>` (the actual access check is intercepted via `MockedStatic<StringHelper>`).

In service tests: stub `userInfo.getAllowDenyMap()` to return a map with the relevant domain keys (e.g., `"AMTypesView"`) populated or null/empty to test the guard branches.

### 14. Do not redeclare `@ExtendWith` already inherited from the base class

`BaseServiceTest` already carries `@ExtendWith(MockitoExtension.class)` and `@ExtendWith(TcIdLoggingExtension.class)`. Subclasses inherit both automatically — redeclaring them compiles but causes confusing duplicate extension registration.

```java
// WRONG — @ExtendWith already declared in BaseServiceTest
@ExtendWith(MockitoExtension.class)
@DisplayName("XxxService Tests")
class XxxServiceTest extends BaseServiceTest { ... }

// CORRECT
@DisplayName("XxxService Tests")
class XxxServiceTest extends BaseServiceTest { ... }
```

Same rule applies to `BaseControllerTest` subclasses.

### 15. Test methods that call controller directly or `verify()` service methods must declare `throws`

When a test calls `controller.method(request)` directly (not through MockMvc) or calls `verify(service).method(...)`, and the underlying method signature declares a checked exception, Java requires the test method to declare that exception too — even though the mock never actually throws it.

**Rule:** every test method that directly invokes a controller method or calls `verify(service).checkedExceptionMethod(...)` must declare `throws Exception` (covers `SQLException`, `IOException`, etc.) or `throws Throwable` (required when the service method declares `throws Throwable`).

```java
// WRONG — compiler error: "unreported exception java.sql.SQLException"
void shouldReturnNullWhenRequestIsNull(TestReporter reporter) {
    controller.saveAmAuditToCommodity(null);
    verify(auditService, never()).saveAmAuditToComm(any()); // saveAmAuditToComm declares throws SQLException
}

// CORRECT
void shouldReturnNullWhenRequestIsNull(TestReporter reporter) throws Exception {
    controller.saveAmAuditToCommodity(null);
    verify(auditService, never()).saveAmAuditToComm(any());
}
```

For service methods that declare `throws Throwable` specifically, `throws Exception` is insufficient — use `throws Throwable`:

```java
// WRONG — Exception does not cover Throwable
void shouldSaveWhenValid(TestReporter reporter) throws Exception {
    when(auditService.saveAmObjectiveComment(any())).thenReturn(resp); // saveAmObjectiveComment throws Throwable
}

// CORRECT
void shouldSaveWhenValid(TestReporter reporter) throws Throwable {
    when(auditService.saveAmObjectiveComment(any())).thenReturn(resp);
}
```

**Pre-write check:** for every service method being tested, read its signature. If it declares `throws Throwable` → all test methods in that nested class use `throws Throwable`. If it declares `throws SomeCheckedException` → use `throws Exception`.

### 16. MockMvc result matchers — every method used must be statically imported

`status()` is only one of several `MockMvcResultMatchers` methods. Each one that is used in a test must be explicitly imported. A wildcard import (`import static ...MockMvcResultMatchers.*`) covers all of them and is preferred when more than one is used.

**Commonly needed matchers — ensure these are imported:**

```java
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
```

Or use the wildcard:

```java
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
```

**Pre-write check:** scan the test plan for any assertion that checks response fields (e.g., `jsonPath("$.messageType")`). If any such assertion exists, add `jsonPath` to the import block before writing the first test method.

### 18. PropertyHelper.isModified is a real static method — needs MockedStatic

`PropertyHelper.isModified(oldValue, newValue)` is a static utility method. Any test for a method that calls it must declare `MockedStatic<PropertyHelper>` and stub the return value. Without this, the real static method executes and may throw or return unexpected results.

```java
try (MockedStatic<PropertyHelper> ph = mockStatic(PropertyHelper.class)) {
    ph.when(() -> PropertyHelper.isModified(anyString(), anyString())).thenReturn(true);
    // ... test body
}
```

The CSV flag `FLAG:PROPERTY_HELPER` signals that the method under test uses this pattern.

### 19. BeanUtils.copyProperties overwrites prior field mutations

`BeanUtils.copyProperties(source, target)` copies all non-null fields from `source` to `target`, overwriting any values previously set on `target`. In tests, any field set on the target object BEFORE the `copyProperties` call in the source method will be overwritten.

**Rule:** when the source method calls `BeanUtils.copyProperties`, set test-specific field values on the target AFTER the copy occurs, or stub the source object to carry the desired values so they survive the copy.

The CSV flag `FLAG:BEAN_COPY` signals that the method under test uses this pattern.

### 20. BaseDTO.getMessageType() auto-initializes to ERROR

When a method creates a response DTO extending `BaseDTO` and does NOT explicitly call `setMessageType(...)` on a particular code path, `getMessageType()` returns the default — which is `ERROR` (not null). Tests for paths that skip `setMessageType()` must assert `ERROR`, not null.

The CSV flag `FLAG:AUTO_MESSAGE_TYPE` signals that the method under test has paths where this applies.

### 17. Always verify DTO setter names against actual DTO source before using them

DTOs in this codebase do not follow a uniform field set. Many do NOT have `setBusinessUnit()`, `setLoginId()`, or other common base-class fields. Before calling any setter in a test builder method:

1. Read the actual DTO source file
2. Confirm the exact setter exists (field name + method name)
3. Use only setters that exist on that specific DTO class

```java
// WRONG — AmAuditToCommSaveOrDeleteRequestDTO has no setBusinessUnit()
AmAuditToCommSaveOrDeleteRequestDTO r = new AmAuditToCommSaveOrDeleteRequestDTO();
r.setBusinessUnit(getTestBusinessUnit()); // compile error

// CORRECT — DTO only has setAmAuditToCommList() and setAmsn()
AmAuditToCommSaveOrDeleteRequestDTO r = new AmAuditToCommSaveOrDeleteRequestDTO();
r.setAmsn(1L);
```

This is covered by the Pre-Write Compilation Gate item #1, but applies equally to every DTO used in builder helpers and test methods — not just method signatures.

---

## Test Method Naming Convention

Format: `shouldXxxWhenYyy` — outcome first, condition second.

- `shouldReturnResponseDtoWhenAuthorizedWithValidRequest`
- `shouldReturnUnauthorizedWhenAccessDenied`
- `shouldCallServiceWhenConditionIsTrue`
- `shouldNotCallServiceWhenConditionIsFalse`
- `shouldThrowExceptionWhenServiceFails`
- `shouldCallAllStepsInOrderWhenLockAcquired`
- `shouldSkipSecondConditionWhenFirstIsFalseShortCircuit` (for MC/DC short-circuit tests)

---

## Test ID Traceability

Every test method must declare its IDs in two places so that failures are immediately traceable back to the test plan and TFS work item without cross-referencing method names.

Two scenarios depending on which CSV `be-write` is reading:

| CSV type | IDs available | Use |
|----------|--------------|-----|
| Mapped CSV (`_mapped.csv`) | `Test ID` + `TFS ID` | Both IDs — `[TC-N][TFS-XXXXX]` |
| Unmapped CSV (`_test_plan.csv`) | `Test ID` only | TC-N only — `[TC-N]` |

### Rule

1. Include the ID(s) in `@DisplayName` as the first token(s)
2. Inject `TestReporter` as a method parameter and publish the ID(s) as the first statement in the body

### Pattern — mapped CSV (with TFS ID)

```java
@Test
@DisplayName("[TC-42][TFS-12345] should return DTO when authorized with valid request")
void shouldReturnDtoWhenAuthorizedWithValidRequest(TestReporter reporter) throws Exception {
    reporter.publishEntry("TC-42|TFS-12345", "shouldReturnDtoWhenAuthorizedWithValidRequest");
    // Given
    ...
}
```

### Pattern — unmapped CSV (TC-N only)

```java
@Test
@DisplayName("[TC-42] should return DTO when authorized with valid request")
void shouldReturnDtoWhenAuthorizedWithValidRequest(TestReporter reporter) throws Exception {
    reporter.publishEntry("TC-42", "shouldReturnDtoWhenAuthorizedWithValidRequest");
    // Given
    ...
}
```

### Why TestReporter — not a logger

The existing test codebase uses no logging framework. `TestReporter` is built into JUnit 5 — no import beyond `org.junit.jupiter.api.TestReporter`, no dependency changes, and its output appears directly in the Surefire report and console output alongside any failure.

### Format

- `@DisplayName` prefix: `[TC-N][TFS-XXXXX]` when both IDs present; `[TC-N]` when TFS ID absent or `UNMAPPED`
- `publishEntry` key: `"TC-N|TFS-XXXXX"` when both present; `"TC-N"` when not
- `publishEntry` value: the method name (aids log scanning)
- `TestReporter` is always the **last** parameter — after any other JUnit 5 injected parameters

### Controller test note

Controller tests throw `Exception` already — `TestReporter` parameter requires no additional `throws` declaration change.

---

## Confidence Assignment

| Confidence | Condition |
|------------|-----------|
| `HIGH` | Behaviour is unambiguous from reading the source — implement fully |
| `MEDIUM` | Some ambiguity — implement fully, add `// REVIEW:` comment in the test |
| `LOW` | Cannot determine expected behaviour without runtime or DB context — implement as best as possible, add `// REVIEW:` comment. Only use `@Disabled` if the test literally cannot be written without state that is impossible to mock |

---

## Test Case Generation Checklist Per Method

Before generating test cases for any method, complete this analysis:

1. **Read the full method body** — do not generate tests from the signature alone
2. **List all decision points** — every `if`, `switch`, ternary, loop, `throw`, `catch`
3. **Classify each decision** — simple (branch coverage) or compound (MC/DC)
4. **For compound conditions** — build the MC/DC table, identify the minimum test set
5. **For loops** — add zero / one / many boundary tests
6. **For each exception path** — add a test that triggers that exact exception
7. **For each early return** — add a test that hits it and verifies nothing after it runs
8. **Data boundaries — numeric** — for every numeric parameter the method inspects: add tests for zero, negative, `MAX_VALUE`, and threshold ±1 (e.g., `count > 100` → test 99, 100, 101)
9. **Data boundaries — strings** — for every String parameter the method inspects: add tests for `null`, `""`, whitespace-only `"   "`, and special characters if used in SQL/HTML
10. **Data boundaries — collections** — for every collection the method inspects: add tests for `null`, empty list, and (where distinct from loop boundary) single-element list
11. **Edge cases** — collaborator returns `null` or empty collection when the method depends on the result; DTO field at minimum valid value vs one below
12. **Permutation tests** — if the method has multiple boolean/enum input flags that drive different top-level branches, identify the distinct paths and write one test per path (see Step 6)
13. **Service-layer role/permission checks** — if the method calls `allowDenyMap.get(...)`, `exportRestricted(...)`, `hasSupplierSiteCodeAccess(...)`, or any similar guard, write tests for null/empty/populated permission list and for access-denied vs access-granted outcomes (see Step 7)
14. **Check the DTO's validateMsg()** — ensure required fields are populated in every test builder
15. **Check for overloaded collaborator methods** — use explicit type matchers
16. **Check for primitive parameters** — use `anyLong()`, `anyInt()`, `anyBoolean()` as appropriate
17. **Grep the exact package for every DTO** — confirm `tipqadatamodel.dto` vs `tipqaservices.dto` before importing
18. **Mark all `@BeforeEach` stubs `lenient()`** — any stub not consumed by every test will throw `UnnecessaryStubbingException`
19. **Use `L` suffix for all `long` literals** in DTO setters, `when()`, and `verify()` call sites
20. **Do not redeclare `@ExtendWith`** already inherited from the base class
21. **Use `anyString()` for non-null String parameters; use `any()` for nullable String parameters** — check the nullable field catalog to determine which. `anyString()` does not match null and will cause test failures when the field is null at runtime
22. **Output the branch inventory table** before writing any test cases for each method — every branch must be explicitly listed and assigned to a TC before proceeding
23. **One-sided `if` and optional-field blocks** — for every `if` without an `else`, and for every `if (!isNullorEmpty(...))` block, test both the taken path (block executes) and the skip path (block does not execute)
24. **Collaborator boolean re-test** — for every boolean-returning collaborator call, test both `true` and `false` return values within this method's tests; never assume another method's tests provide coverage here
