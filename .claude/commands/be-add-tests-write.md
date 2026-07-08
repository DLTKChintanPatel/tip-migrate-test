# Backend Incremental Test Generation — Write Tests from Context File

**Arguments:** $ARGUMENTS

Expected format:

```text
/be-add-tests-write <context_file>
```

Example:

```text
/be-add-tests-write c52e30c2_CorrectiveActionService_context.md
```

The argument is the context file produced by `/be-add-tests`. Search for it under:
```
../../unittest-docs/test-generation/incremental/
```

---

## Before Doing Anything — Load the Skill

Apply all rules, patterns, pitfalls, and logic coverage strategy from the `be-test-engineer` skill. Every test you write must follow that skill exactly — JUnit 5, Mockito 5, AssertJ, `lenient()` stubs, typed matchers, base class selection, all pitfalls including nullable matchers, PropertyHelper, BeanUtils, and BaseDTO.

---

## Purpose

Read a context file produced by `/be-add-tests`, fetch test case details from TFS, write the Java test methods, assign final TC-N numbers, update TFS titles, compile, and run tests.

This command handles:
- Writing NEW test cases (status: PENDING in context file)
- Creating the test file skeleton if it doesn't exist (transition period)
- Compilation failure loops with TFS sync when needed
- Progress tracking in the context file (resumable)

---

## Step 1 — Read and Validate Context File

Locate `$ARGUMENTS` under:
```
../../unittest-docs/test-generation/incremental/
```

Parse the context file. Verify:
- Metadata section exists (commit, production file, test file path)
- New Test Cases section exists with at least one PENDING entry
- If all entries are APPLIED → report "All test cases already written" and stop
- If some are APPLIED and some PENDING → resume from the first PENDING entry

Extract from the context file:
- Production file path and changed method bodies
- Test file path (or MISSING flag)
- Existing coverage map (TC/TFS IDs already in the test file)
- @Mock fields, @BeforeEach stubs, helper methods
- Nullable field catalog
- Framework patterns detected
- Internal call graph
- All NEW test case entries with TFS IDs

---

## Step 2 — Determine Highest TC-N (Concurrency Safety)

**Do NOT use the "Highest TC-N at analysis time" from the context file.** Another dev may have added tests since the analysis ran.

Read the **current** test file from disk. Parse every `@DisplayName` annotation and extract `[TC-N]` values. Find the maximum.

If the test file doesn't exist, start at TC-1.

Record: `NEXT_TC = max_found + 1`

---

## Step 3 — Fetch Test Cases from TFS and Validate

For each PENDING new test case in the context file:

### 3a. Fetch from TFS

Call MCP `get_work_item` with the TFS ID. Extract:
- Title (test description)
- Steps (`Microsoft.VSTS.TCM.Steps` — Given/When/Then)
- Expected result

### 3b. Validate Against Source

Read the source method body from the context file (or from disk if the file has changed since analysis).

Compare the TFS test description against the source code:
- Does the described scenario match an actual branch/condition in the source?
- Are the Given/When/Then steps achievable with the current method signature and collaborators?

**If mismatch detected:**

```markdown
## Mismatch Detected — TFS-<XXXXX>

TFS description: <what TFS says>
Source reality: <what the code actually does>

Options:
1. Trust TFS description — write test as described
2. Trust source code — adjust test to match reality and update TFS
3. Skip this test case — investigate later
```

Wait for dev to decide before proceeding.

### 3c. Check for Externally Created TFS Items

If a TFS ID was not created by `/be-add-tests` (not found in the context file's New Test Cases section but passed directly):

```markdown
## Warning — TFS-<XXXXX> Not From This Workflow

This TFS work item was not created by /be-add-tests.
It may have different formatting or assumptions.

Proceed with writing a test for it? (y/n)
```

Wait for dev confirmation.

---

## Step 4 — Create Test File Skeleton (if needed)

If the context file indicates `MISSING` test file:

### 4a. Determine structure

Read the production file to identify:
- Package declaration
- Layer (Controller/Service/DAO)
- All `@Autowired` / injected fields → `@Mock` declarations
- Commonly called collaborators → `@BeforeEach` stubs

### 4b. Write skeleton

| Layer | Extends |
|-------|---------|
| Controller | `BaseControllerTest` |
| Service | `BaseServiceTest` |
| DAO | `BaseDAOTest` |

```java
package <mirror source package>;

// imports...

@DisplayName("<ClassName> Tests")
class <ClassName>Test extends <BaseXxxTest> {

    // @Mock fields for every injected dependency
    @Mock private XxxDAO xxxDAO;
    // ...

    @InjectMocks private <ClassName> <instanceName>;

    @BeforeEach
    void setUp() {
        // ReflectionTestUtils.setField for non-standard injections
        // lenient() stubs for commonly used collaborators
        lenient().when(userInfo.getBusinessUnit()).thenReturn("TU");
        lenient().when(userInfo.getLoginId()).thenReturn("testuser");
        // ...
    }

    // Builder/helper methods as needed
}
```

Follow all `be-test-engineer` rules:
- No `@ExtendWith` redeclaration
- All `@BeforeEach` stubs use `lenient()`
- `ReflectionTestUtils.setField` for every field `@InjectMocks` may miss

---

## Step 5 — Write Test Methods

Process each PENDING new test case in order. For each:

### 5a. Assign TC-N

```
TC-N = NEXT_TC
NEXT_TC = NEXT_TC + 1
```

### 5b. Read Implementation Context

From the context file, gather:
- Full method body
- Framework patterns (BeanUtils, PropertyHelper, etc.)
- Nullable field catalog (determines `any()` vs `anyString()`)
- Internal call graph (determines transitive stub requirements)
- Existing stubs/mocks in the test file

### 5c. Write the Test Method

Apply full `be-test-engineer` and `be-write-agent-rules` standards:

```java
@Test
@DisplayName("[TC-<N>][TFS-<XXXXX>] <test description>")
void tc<N>_<camelCaseDescription>(TestReporter reporter) throws Exception {
    reporter.publishEntry("TC-<N>|TFS-<XXXXX>", "<methodUnderTest>");

    // Given
    // [stubs from the context file's existing stubs + new stubs needed]
    // [lenient() for stubs below exit point on negative paths]
    // [any() for nullable String params per catalog]
    // [MockedStatic<PropertyHelper> if flagged]
    // [set values on source object if BeanUtils.copyProperties flagged]

    // When
    // [call the method under test]

    // Then
    // [AssertJ assertions]
    // [verify mock interactions]
}
```

**Matcher rules (from updated be-test-engineer):**

| Parameter | Nullable? | Use |
|-----------|-----------|-----|
| `long` / `Long` | — | `anyLong()` |
| `int` / `Integer` | — | `anyInt()` |
| `boolean` / `Boolean` | — | `anyBoolean()` |
| `String` (non-null) | NO | `anyString()` |
| `String` (nullable per catalog) | YES | `any()` |
| `List<?>` | — | `anyList()` |
| Specific class | — | `any(SomeClass.class)` |

**Framework pattern handling:**

| Pattern in context | Action |
|--------------------|--------|
| `FLAG:PROPERTY_HELPER` | Wrap test in `MockedStatic<PropertyHelper>`, stub `isModified`, use `thenCallRealMethod()` for `copyProperties` |
| `FLAG:BEAN_COPY` | Set expected field values on the source object (request DTO), not the target |
| `FLAG:AUTO_MESSAGE_TYPE` | Assert `getMessageType()` equals ERROR (not null) on unset paths |
| `FLAG:INTERNAL_CALL:<chain>` | Include transitive stubs for all DAOs/services in the call chain |
| `FLAG:NULLABLE_STRING:<field>` | Use `any()` not `anyString()` for that parameter position |

### 5d. Placement

- **If `@Nested` class exists for the method:** append the new `@Test` method at the end of that `@Nested` class
- **If no `@Nested` class exists:** create a new `@Nested` class at the **end of the test file** (before the closing brace)
- New tests are always appended at the end — never inserted in the middle

```java
@Nested
@DisplayName("<methodName>")
class <MethodName>Tests {
    // new @Test methods here
}
```

---

## Step 6 — Update TFS Titles with TC-N

After all test methods are written (before compilation), update each new TFS work item's title via MCP:

```
Current title:  <Test Description>
Updated title:  [TC-<N>] <Test Description>
```

Call MCP `update_work_item` for each:
- Field: `System.Title`
- Value: `[TC-<N>] <original title>`

If MCP fails, report it and add a TODO comment in the test method:
```java
// TODO: TFS title update pending — manually add [TC-N] prefix to TFS-XXXXX
```

---

## Step 7 — Compile

Run:
```bash
mvn test-compile -pl <module> -q
```

**If compilation succeeds:** proceed to Step 8.

**If compilation fails:** enter fix loop:

1. Analyze the compilation error
2. Classify:
   - **Implementation fix** (wrong import, missing stub, typo, wrong method signature) → fix Java only
   - **Test-case-logic fix** (wrong expected value, wrong approach, wrong branch setup) → fix Java AND update TFS via MCP
3. Propose fix → dev confirms → apply
4. If test-case-logic fix: update the affected TFS work item's steps/expected
5. Retry compile
6. Repeat until success or dev stops

---

## Step 8 — Run Tests

Run:
```bash
mvn test -pl <module> -Dtest=<TestClassName>
```

**If all tests pass:** proceed to Step 9.

**If tests fail:** enter fix loop (same as Step 7 but for runtime failures):

1. Analyze the test failure (assertion error, NPE, unexpected invocation, etc.)
2. Classify: implementation fix vs test-case-logic fix
3. Propose fix → dev confirms → apply
4. If test-case-logic fix: update TFS via MCP
5. Re-run tests
6. Repeat until all pass or dev stops

---

## Step 9 — Update Context File

Update the context file with final results:

For each NEW test case:
- Status: `PENDING` → `APPLIED`
- Record assigned TC-N
- Record TFS title update status

If any failed:
- Status: `PENDING` → `FAILED`
- Record the error and what was attempted

```markdown
## New Test Cases
| TFS ID | TC-N | Method | Test Description | Status | Notes |
|--------|------|--------|-----------------|--------|-------|
| 2718583 | TC-589 | processToNextCaState | ... | APPLIED | TFS title updated |
| 2718584 | TC-590 | processToNextCaState | ... | APPLIED | TFS title updated |
| 2718585 | TC-591 | validateCaData | ... | FAILED | Compilation error — stub mismatch |
```

---

## Step 10 — Print Summary

```markdown
## Incremental Test Write Complete — <context_file>

Test file:            <path>
Test cases written:   <N> of <M>
  APPLIED:            <N>
  FAILED:             <N> [investigate and re-run]

TC-N range:           TC-<first> through TC-<last>
TFS titles updated:   <N> of <M>

Compilation:          PASSED
Test execution:       <N> tests run, <N> passed, <N> failed

[If any FAILED:]
Failed items:
  TFS-<XXXXX>: <reason>
  → Re-run /be-add-tests-write <context_file> to retry FAILED items

[If all APPLIED:]
All test cases written and verified.
Context file updated: <path>
```

---

## Rules

- **Never write test code without dev confirmation on mismatches** (Step 3b)
- **Assign TC-N from current test file state** — never from context file's analysis-time value
- **TFS title updated AFTER writing, BEFORE compilation** — so the title reflects the final TC-N
- **Full `be-test-engineer` rules** — no shortcuts, no reduced coverage
- **Implementation fix vs logic fix distinction** — only update TFS when the test case itself changes, not for stub/import fixes
- **Progress is resumable** — context file tracks PENDING/APPLIED/FAILED; re-running picks up from first PENDING
- **If MCP fails**, report and add TODO comment — never block the Java workflow for a TFS sync failure
- **New tests at end of file** — never insert in the middle of existing test structure
- **One at a time for mismatches** — if TFS/source mismatch, resolve before writing that test
