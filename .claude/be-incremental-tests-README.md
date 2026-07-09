# Backend Incremental Test Generation — User Guide

## Overview

Two commands for adding/updating unit tests for code changes, integrated with TFS via MCP.

```
/be-add-tests <commit> [ac_file]     Analyze → Update TFS → Create TFS → Context file
/be-add-tests-write <context_file>   Write Java tests → Assign TC-N → Update TFS titles → Compile → Run
```

---

## Prerequisites

- Claude Code CLI with MCP Azure DevOps server configured
- TFS project: `TIP`
- Java 16+, Maven, project builds successfully
- `.claude/commands/` contains: `be-add-tests.md`, `be-add-tests-write.md`, `be-test-engineer.md`

---

## Quick Start

### Step 1 — Commit your code change

```bash
git add -A && git commit -m "Fix: corrected null check in processToNextCaState"
```

Note the commit hash (e.g., `c52e30c2`).

### Step 2 — Run analysis

```
/be-add-tests c52e30c2
```

Or with acceptance criteria:

```
/be-add-tests c52e30c2 Bug_2589002_AC.md
```

**What happens:**
- Analyzes all production code changes in the commit
- Finds existing test files and parses current test coverage
- Validates any test file changes you already made in the commit
- Classifies each change as UPDATE, NEW, or ORPHAN
- For UPDATES: proposes changes one at a time (you confirm each)
  - Updates TFS work item via MCP
  - Applies Java test code change
  - Verifies compilation
- For NEW: creates TFS work items via MCP (no TC-N yet)
- For ORPHANS: flags tests that cover removed code
- Produces a context file

### Step 3 — Link TFS work items

The command tells you which TFS work items were created. Go to TFS web UI and link them to your test suite.

### Step 4 — Write the tests

```
/be-add-tests-write c52e30c2_CorrectiveActionService_context.md
```

**What happens:**
- Reads the context file
- Fetches test details from TFS via MCP
- Assigns final TC-N numbers (reads current test file to avoid conflicts)
- Writes Java test methods (appended to end of file)
- Updates TFS titles with `[TC-N]` prefix via MCP
- Compiles and runs tests
- If failures: fix loop (you confirm each fix)

---

## Examples

### Example 1 — Bug fix (changes existing behavior)

You fixed a null check in `CorrectiveActionService.processToNextCaState`:

```
/be-add-tests a1b2c3d
```

Output:
```
Updates Required: 2
  TC-11 [TFS-2718593]: assertion value changed (expected "" not null)
  TC-29 [TFS-2718611]: stub argument mismatch (anyString → any for nullable param)

New Test Cases: 0
Orphaned Tests: 0

Context file: unittest-docs/test-generation/incremental/a1b2c3d_CorrectiveActionService_context.md
```

The command walks you through each update one at a time. No write phase needed (no new tests).

### Example 2 — Enhancement (adds new branch)

You added a new validation check in `AuditService.createOrUpdateAudit`:

```
/be-add-tests b2c3d4e
```

Output:
```
Updates Required: 0
New Test Cases: 4
  TFS-2720001: Validation passes when new field is valid
  TFS-2720002: Validation fails when new field is null
  TFS-2720003: Validation fails when new field is empty string
  TFS-2720004: Validation skipped when modLinkFrom is AM

Orphaned Tests: 0

Next steps:
  1. Link TFS-2720001 through TFS-2720004 to your test suite
  2. Run: /be-add-tests-write b2c3d4e_AuditService_context.md
```

After linking in TFS:

```
/be-add-tests-write b2c3d4e_AuditService_context.md
```

Output:
```
Test cases written: 4 of 4
TC-N range: TC-156 through TC-159
TFS titles updated: 4 of 4
Compilation: PASSED
Test execution: 159 tests run, 159 passed, 0 failed
```

### Example 3 — With acceptance criteria

```
/be-add-tests c3d4e5f Bug_2589002_AC.md
```

Output includes AC traceability:
```
AC Verification:
  AC-001: VERIFIED (code SATISFIED, test COVERED by TC-45)
  AC-002: TEST-GAP (code SATISFIED, no test coverage)
  AC-003: VERIFIED (code SATISFIED, test COVERED by TC-78)

New test case TFS-2720005 linked to AC-002
```

### Example 4 — Code removal (orphaned test)

You removed a deprecated method:

```
/be-add-tests d4e5f6g
```

Output:
```
Updates Required: 0
New Test Cases: 0
Orphaned Tests: 1
  TC-42 [TFS-2718624]: tests removed method voidCorrectiveAction

  Action required — choose one:
  1. Remove the test method and deactivate TFS work item
  2. Keep the test
```

### Example 5 — No test file exists (transition period)

You're working on a file that hasn't gone through the full test generation pipeline:

```
/be-add-tests e5f6g7h
```

Output:
```
Test file: SupplierService_Test.java — MISSING (will create skeleton)
New Test Cases: 12

Next steps:
  1. Link TFS items to your test suite
  2. Run: /be-add-tests-write e5f6g7h_SupplierService_context.md
     (skeleton + test methods will be created)
```

---

## Resuming After Interruption

The context file tracks progress. If you stop midway:

```
/be-add-tests-write b2c3d4e_AuditService_context.md
```

It picks up from the first PENDING item. Already-APPLIED items are skipped.

---

## File Structure

```
.claude/commands/
  be-add-tests.md              Command: analyze commit
  be-add-tests-write.md        Command: write tests from context
  be-test-engineer.md          Skill: rules, patterns, pitfalls (shared)

unittest-docs/test-generation/
  incremental/                 Context files (one per commit+class)
    a1b2c3d_CorrectiveActionService_context.md
    b2c3d4e_AuditService_context.md
```

---

## Coverage Standards

Both commands apply the full `be-test-engineer` coverage rules — no exceptions:

- Branch coverage (true/false for every `if`)
- MC/DC for compound conditions (N+1 tests)
- Loop boundaries (zero/one/many)
- Exception paths (one per `catch`)
- Data boundaries (null, empty, zero, MAX_VALUE, threshold +/-1)
- Permission/ACL paths (null/empty/populated, denied/granted)
- One-sided `if` skip paths
- Collaborator boolean return (both true and false)

---

## TFS Integration

| Action | When | MCP Call |
|--------|------|----------|
| Update existing work item | UPDATE classification | `update_work_item` |
| Create new work item | NEW classification | `create_work_item` (type: Test Case, project: TIP) |
| Add TC-N to title | After write phase assigns TC-N | `update_work_item` (title field) |
| Deactivate orphaned item | Dev chooses to remove | Dev does manually in TFS |

New TFS items are created WITHOUT `[TC-N]` prefix. The prefix is added after `/be-add-tests-write` assigns the final number.

---

## Troubleshooting

**"All test cases already written"** — The context file shows all items as APPLIED. Nothing left to write.

**MCP connection fails** — TFS operations are skipped with a TODO comment in the test code. Fix TFS manually later.

**Compilation fails during write** — The command enters a fix loop. Confirm each proposed fix. Implementation-only fixes (wrong import, missing stub) don't update TFS. Test-case-logic fixes update TFS too.

**TC-N conflict** — The write command re-reads the test file at write time, not at analysis time. If another dev added tests between the two phases, TC-N numbers adjust automatically.

**Test file doesn't exist** — The write command creates a minimal skeleton (base class, @Mock fields, @BeforeEach) and appends tests. Only changed methods get tests, not the full file.
