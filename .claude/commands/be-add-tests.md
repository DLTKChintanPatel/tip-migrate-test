# Backend Incremental Test Generation — Analyze Commit & Create/Update TFS Test Cases

**Arguments:** $ARGUMENTS

Expected format:

```text
/be-add-tests <commit_id>
/be-add-tests <commit_id> <acceptance_criteria_file>
```

Examples:

```text
/be-add-tests c52e30c2
/be-add-tests c52e30c2 Bug_2589002_AC.md
```

The commit ID is required. The acceptance criteria file is optional. If two arguments are given, detect which is the commit (`git cat-file -t` returns `commit`) and which is the file path.

---

## Before Doing Anything — Load the Skill

Apply all rules, patterns, pitfalls, and logic coverage strategy from the `be-test-engineer` skill. Every coverage judgement, branch analysis, and MC/DC decision must follow that skill exactly. No lite mode, no reduced coverage for small changes.

---

## Purpose

Given a **commit**, this command:

1. Analyzes all production code changes in the commit
2. Locates existing test files and parses their current test coverage (TC/TFS IDs)
3. Validates any test file changes already in the commit (dev's manual fixes)
4. Classifies each change: **UPDATE**, **NEW**, or **ORPHAN**
5. If AC file provided: verifies code satisfies acceptance criteria and maps AC to tests
6. For UPDATES: proposes Java changes + updates TFS work items via MCP (one at a time, dev confirms each)
7. For NEW: creates TFS work items via MCP (no TC-N yet — assigned during write phase)
8. For ORPHANS: flags for dev decision
9. Produces a **context file** that `/be-add-tests-write` consumes

This command **does NOT assign TC-N numbers to new test cases.** TC-N is assigned at write time by `/be-add-tests-write` to avoid concurrency conflicts.

---

## Step 1 — Validate Inputs

- Resolve which argument is the commit (`git cat-file -t <id>` returns `commit`).
- Verify the commit exists in Git history. If not → stop with clear error.
- If AC file argument is present, verify it exists and is readable (`.md`, `.txt`, `.csv`, `.xlsx`). If not → stop with clear error.
- If no usable arguments → print usage block and stop.

---

## Step 2 — Read Commit Changes

Run:

```bash
git show <commit_id> --stat
git diff <commit_id>~1 <commit_id>
```

Separate changed files into categories:

| Category | Action |
|----------|--------|
| Production Java files (under `src/main/java`) | Analyze for test impact |
| Test Java files (under `src/test/java`) | Validate dev's changes |
| Non-Java files (pom.xml, .properties, README, etc.) | Note in report for context, skip analysis |

For each changed production file:

1. Determine layer from path:

   | Path contains | Layer |
   |---------------|-------|
   | `TipQAWeb/.../controller/` | Controller |
   | `TipQAServices/.../service/` | Service |
   | `TipQADataModel/.../dao/` | DAO |

2. Identify changed methods — read the **full method body** from the working tree for each changed method (never analyze from diff hunks alone)

3. For each changed method, catalog:
   - Added/removed/changed conditions (`if`, `switch`, ternary)
   - Added/removed `catch` blocks and `throw` statements
   - Changed collaborator calls (different DAO, different arguments)
   - Changed return values or error messages
   - Added/removed parameters
   - Added/removed loops
   - Changed authorization/permission logic

4. Produce the **method change inventory**:

   | File | Method | Change Type | New/Changed Logic | Impact |
   |------|--------|-------------|-------------------|--------|

---

## Step 3 — Read Acceptance Criteria (if provided)

If no AC file was provided, skip to Step 4.

Parse the AC file using the same rules as `be-ac-verify`:

**Structured format** (preferred):
```text
### AC-001: <short title>
- **Given:** <precondition>
- **When:** <action / trigger>
- **Then:** <verifiable expected outcome>
```

**Free-form fallback:** extract criteria best-effort, assign synthetic IDs `AC-001, AC-002, …`.

Build the AC inventory:

| AC ID | Criterion | Given | When | Then | Priority |
|-------|-----------|-------|------|------|----------|

---

## Step 4 — Locate and Parse Existing Test Files

For each changed production file, find its test counterpart:

| Production path | Test path |
|-----------------|-----------|
| `TipQAWeb/.../controller/Xxx.java` | `TipQAWeb/src/test/java/.../controller/XxxTest.java` |
| `TipQAServices/.../service/Xxx.java` | `TipQAServices/src/test/java/.../service/XxxTest.java` |
| `TipQADataModel/.../dao/Xxx.java` | `TipQADataModel/src/test/java/.../dao/XxxTest.java` |

Mirror subdirectories — read the `package` declaration from the source file.

**If test file exists:**

Parse it completely:
- All `@Mock` fields
- All `@BeforeEach` stubs
- All helper/builder methods
- Every `@Test` method with:
  - `@DisplayName` → extract `[TC-N]` and `[TFS-XXXXX]`
  - `@Nested` class grouping (method under test)
  - Stubs (`when(...).thenReturn(...)`)
  - Assertions (`assertThat(...)`)
  - Verifications (`verify(...)`)
- Record the highest TC-N found

Build the **existing coverage map**:

| @Nested Group | TC-N | TFS ID | Test Method | What It Validates |
|---------------|------|--------|-------------|-------------------|

**If test file does not exist:**

Record as `MISSING TEST FILE`. All test cases will be NEW. During write phase, a minimal skeleton will be created.

---

## Step 5 — Validate Dev-Modified Tests (if test files changed in commit)

If the commit includes changes to test files:

1. Diff the test file changes
2. For each changed test method:
   - Does it follow `be-test-engineer` rules? (AssertJ, lenient(), typed matchers, etc.)
   - Is the change correct given the production code change?
   - Are there `anyString()` matchers on nullable parameters? (should be `any()`)
   - Are there missing `lenient()` on stubs below exit points?
   - Are there missing `MockedStatic` for `PropertyHelper.isModified`?
   - Does it account for `BeanUtils.copyProperties` overwrite behavior?

Record validation results:

| Test Method | TC-N | TFS ID | Issue Found | Severity |
|-------------|------|--------|-------------|----------|

---

## Step 6 — Analyze and Classify

### 6a. Framework Pattern Detection

For each changed method, scan for:

| Pattern | Flag |
|---------|------|
| `BeanUtils.copyProperties(source, target)` | Note: fields set before copy get overwritten |
| `BeanUtils.copyProperties(x, y)` before null check on `x` | Note: null input causes IllegalArgumentException |
| `PropertyHelper.isModified(a, b, ...)` | Note: real static call, needs MockedStatic for canSave=false tests |
| `PropertyHelper.copyProperties(a, b)` | Note: real static call, needs thenCallRealMethod() |
| `BaseDTO.getMessageType()` | Note: auto-initializes to ERROR when null |

### 6b. Nullable Field Catalog

For each changed method, check every String parameter passed from a domain object getter. If the field is commonly null (no setter in standard flow), record it:

| Method | Parameter Position | Field | Nullable? |
|--------|-------------------|-------|-----------|
| `saveAgingInfo` | 5 | `caDeptResp` | YES |

### 6c. Internal Call Graph

If the changed method calls other public methods on the same service, trace the full chain:

```
saveDiscrepancy → createOrUpdate → getCorrectiveAction
                                 → validateCorrectiveActionData
```

### 6d. Classification

For each changed branch/condition, cross-reference against existing coverage map (Step 4):

**UPDATE — existing test affected by code change:**
- The changed condition/return value/error message corresponds to what an existing test validates
- The existing test's stubs, assertions, or verifications need to change
- Has an existing TFS ID

**NEW — no test coverage exists:**
- New branch, new condition, new catch block, new validation, new method
- Apply full `be-test-engineer` coverage rules:
  - Branch coverage (true/false for every new `if`)
  - MC/DC for new compound conditions (N+1 tests)
  - Loop boundaries (zero/one/many)
  - Exception paths
  - Data boundaries (null, empty, zero, MAX_VALUE, threshold ±1)
  - Permission/ACL paths
  - One-sided `if` skip paths
  - Collaborator boolean return both true and false
- Each required test case = one NEW item

**ORPHAN — test covers removed code:**
- A branch or method was removed from the source
- An existing test validates behavior that no longer exists
- Has an existing TFS ID
- Do NOT auto-delete — flag for dev decision

### 6e. AC Verification (if AC file provided)

For each acceptance criterion:

| AC ID | Code Status | Test Status | Overall |
|-------|-------------|-------------|---------|
| AC-001 | SATISFIED / PARTIAL / NOT-IMPLEMENTED | COVERED / PARTIAL / MISSING | VERIFIED / CODE-GAP / TEST-GAP |

Map each AC to specific TFS work items (existing or new).

---

## Step 7 — Generate Report

Present a single consolidated report:

```markdown
## Incremental Test Analysis Report — <commit_short>

### Commit
- Hash: <full hash>
- Message: <commit message>
- Files changed: <count> production, <count> test, <count> other

### Changed Production Files
| File | Layer | Methods Changed |
|------|-------|----------------|

### Dev-Modified Tests Validation
[If test files were changed in the commit]
| Test File | Test Method | TC-N | TFS ID | Validation | Issues |
|-----------|-------------|------|--------|------------|--------|

### Updates Required (existing tests)
| # | Test File | TC-N | TFS ID | Reason | Proposed Change |
|---|-----------|------|--------|--------|-----------------|

### New Test Cases Required
| # | Test File | Method | Test Description | Coverage Rule | Linked AC |
|---|-----------|--------|-----------------|---------------|-----------|

### Orphaned Tests
| # | Test File | TC-N | TFS ID | Reason (code removed) |
|---|-----------|------|--------|-----------------------|

### AC Traceability (if AC provided)
| AC ID | Criterion | Code Status | Test Status | Overall |
|-------|-----------|-------------|-------------|---------|

### Summary
- Updates: <N>
- New test cases: <N>
- Orphaned tests: <N>
- No changes needed: [if applicable, with justification]
```

**If no changes needed:** Report "No test changes required" with justification the dev can reference for why no test update was necessary.

Wait for dev to review the report before proceeding.

---

## Step 8 — Process UPDATES (one at a time)

For each UPDATE item, in sequence:

### 8a. Propose and Confirm

```markdown
## Update #N of M — TC-<N> [TFS-<XXXXX>]

Test: <test method name>
File: <test file path>

### Current test code (relevant section):
[show the current stubs/assertions that need changing]

### Proposed change:
[show what changes and why]

### TFS fields to update:
- Title: [only if changed]
- Steps: [only if changed]

Proceed?
```

**Do not apply any change until the dev confirms.**

### 8b. Update TFS First

After dev confirms, update the TFS work item via MCP:
- Call `update_work_item` with the TFS ID
- Only update fields that actually changed
- If MCP fails, report it and continue (do not block the Java update)

### 8c. Apply Java Change

Edit the test file with the proposed change.

### 8d. Compile

Run:
```bash
mvn compile -pl <module> -Dmaven.test.skip=true -q
mvn test-compile -pl <module> -q
```

**If compilation succeeds:** Mark as APPLIED in context file, move to next update.

**If compilation fails:** Enter `be-fix`-style loop:
1. Analyze the compilation error
2. Determine: is this an **implementation fix** (wrong import, typo, missing stub) or a **test-case-logic fix** (different expected value, different approach)?
3. Propose fix → dev confirms → apply
4. If test-case-logic fix: also update TFS via MCP
5. Retry compile
6. Repeat until success or dev stops

---

## Step 9 — Process NEW Test Cases

### 9a. Create TFS Work Items

For each NEW test case, create a TFS work item via MCP:

```
workItemType: Test Case
projectId: TIP
title: <Test Description>      ← NO [TC-N] prefix — assigned at write time
description: <formatted test steps and expected result>
```

The title is the test description only. `[TC-N]` will be prepended by `/be-add-tests-write` after final TC-N assignment.

Record the returned TFS ID.

### 9b. Report Created Items

```markdown
## New TFS Work Items Created

| # | TFS ID | Test Description | Method | Linked AC |
|---|--------|-----------------|--------|-----------|

**Next steps:**
1. Link these TFS work items to your test suite in TFS web UI
2. Run: `/be-add-tests-write <context_file_path>`
```

Suggest which test suite to link to based on the module/file name.

---

## Step 10 — Flag ORPHANS

For each orphaned test:

```markdown
## Orphaned Test Flagged

TC-<N> [TFS-<XXXXX>]: <test description>
File: <test file path>
Reason: <what was removed from the source>

Action required — choose one:
1. Remove the test method and deactivate TFS work item
2. Keep the test (still validates related behavior)
```

Record dev's decision in context file.

---

## Step 11 — Generate Context File

Save to:
```
../../unittest-docs/test-generation/incremental/<commit_short>_<ClassName>_context.md
```

If the commit changes multiple classes, generate one context file per class.

Format:

```markdown
# Test Implementation Context — <ClassName>

## Metadata
- Commit: <full hash>
- Date: <ISO 8601>
- Production file: <path>
- Test file: <path> (or MISSING — skeleton needed)
- AC file: <path or N/A>
- Highest TC-N at analysis time: <N>

## Changed Methods
[For each changed method:]

### <methodName> (lines <start>-<end>)
- Change type: <added/modified/signature changed>
- Internal calls: <list of called service methods, or none>
- Framework patterns: <BeanUtils.copyProperties, PropertyHelper.isModified, etc., or none>

```java
[full method body snapshot]
`` `

## Existing Coverage Map
| @Nested Group | TC-N | TFS ID | Test Method | What It Validates | Status |
|---------------|------|--------|-------------|-------------------|--------|
[every existing test for changed methods]

## Test File Structure
### @Mock Fields
[list all existing @Mock declarations]

### @BeforeEach Stubs
[list all existing stubs in setUp]

### Helper/Builder Methods
[list method signatures]

## Nullable Field Catalog
| Method | Param Position | Field | Matcher to Use |
|--------|---------------|-------|----------------|

## Framework Patterns Detected
[list each pattern with guidance for write phase]

## Internal Call Graph
[call chains for changed methods]

## Updated Test Cases
| TC-N | TFS ID | Status | Change Description |
|------|--------|--------|--------------------|
[each UPDATE — status: APPLIED or FAILED]

## New Test Cases
| TFS ID | Method | Test Description | Coverage Rule | Linked AC | Status |
|--------|--------|-----------------|---------------|-----------|--------|
[each NEW — status: PENDING]

## Orphaned Test Cases
| TC-N | TFS ID | Reason | Dev Decision |
|------|--------|--------|--------------|
[each ORPHAN — decision: REMOVE or KEEP]

## AC Traceability (if applicable)
| AC ID | Criterion | Code Status | TFS IDs (existing + new) |
|-------|-----------|-------------|--------------------------|

## Dev-Modified Test Validation
| Test Method | TC-N | TFS ID | Issues Found |
|-------------|------|--------|--------------|
```

---

## Step 12 — Print Summary

```markdown
## Incremental Test Analysis Complete — <commit_short>

Files analyzed:       <N> production, <N> test
Methods changed:      <N>

Updates applied:      <N> of <N> (TFS + Java synced)
New TFS work items:   <N> created (TC-N assigned at write time)
Orphaned tests:       <N> flagged

[If AC provided:]
AC verification:
  VERIFIED:           <N>
  CODE-GAP:           <N>
  TEST-GAP:           <N>

Context file:         unittest-docs/test-generation/incremental/<filename>

Next steps:
  1. Link new TFS work items to your test suite
  2. Run: /be-add-tests-write <context_file_path>
```

---

## Rules

- **Never apply any change without dev confirmation** (updates are one-at-a-time)
- **TFS before Java** — update/create TFS work items before applying Java code changes
- **No TC-N on new TFS items** — TC-N is assigned at write time only
- **Full `be-test-engineer` coverage depth** — MC/DC, boundaries, DFT, no exceptions
- **If MCP fails for TFS**, report it and leave a TODO — do not block the workflow
- **One context file per class** — even if the commit touches multiple classes
- **Committed code only** — do not analyze uncommitted changes
- **Non-Java files** — note in report for context, skip test analysis
