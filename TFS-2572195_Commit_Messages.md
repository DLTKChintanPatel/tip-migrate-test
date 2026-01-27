# TFS-2572195: Git Commit Messages

## Option 1: Single Comprehensive Commit

```
TFS-2572195: Fix inspection data loss with RI-pattern selective updates and transaction safety

Fixed critical data loss issue where user-entered inspection results, measurements,
and criteria data were being lost during save operations.

Frontend Changes:
- Prevent default memo text from overwriting existing user results by adding
  explicit empty check in loadInspectionData() (line 1712-1713)
- Add explicit editor-to-grid synchronization in changedMemotext() to capture
  current editor value before save operations (line 1750-1758)
- Implement RI-pattern selective field updates with index-based matching in
  saveInspectionRow() to preserve user-entered data (measure, passQty, failQty,
  attribute) while updating server-calculated fields (line 1985-2067)
- Maintain object references to prevent UI binding loss
- Optimize from O(n²) key-based to O(n) index-based matching for IP inspection

Backend Changes:
- Add @Transactional annotation to saveInspectionRow() in InspectionService.java
  to ensure atomic database operations and automatic rollback on failure
- Prevent partial saves where some criteria commit and others fail

Technical Details:
- Aligns with TFS-2559328 RI pattern philosophy (selective updates)
- Uses index-based matching instead of key-based for IP's in-order guarantee
- All database operations now wrapped in single transaction for ACID compliance
- Preserves user-entered fields, updates only server-calculated fields

Impact:
- Eliminates data loss during save operations
- Prevents default values from overwriting user input
- Ensures transaction safety for multi-row saves
- Maintains compatibility with Receiving Inspection pattern

Files Changed:
- code/client/src/sm_client/app/components/ipInspect/ipInspectInspect/ipInspectInspect.component.ts (~90 lines)
- code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/InspectionService.java (+1 line)

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

---

## Option 2: Multiple Focused Commits

### Commit 1: Frontend - Prevent Default Text Overwrite

```
TFS-2572195: Prevent default memo text from overwriting user-entered results

Add explicit empty check before fetching default memo text in loadInspectionData().
Only load default text when result field is truly empty (null or whitespace),
preventing overwrite of existing user-entered values.

Changed condition from:
  if (!isTextRevised)
To:
  if (!isTextRevised && (!result || result.trim() === ''))

This fixes the issue where default memo text would replace user's custom entries
when switching between criteria rows or reloading inspection data.

File: code/client/src/sm_client/app/components/ipInspect/ipInspectInspect/ipInspectInspect.component.ts
Lines: 1712-1713
Method: loadInspectionData()

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

---

### Commit 2: Frontend - Add Explicit Editor Synchronization

```
TFS-2572195: Add explicit editor-to-grid sync in changedMemotext()

Ensure result editor value is explicitly synced to grid data before any
validation or save operations. This prevents data loss when user makes changes
in the editor and immediately saves without triggering other sync points.

Added explicit sync:
  const currentEditorValue = this.resultEditor.option('value');
  this.domain.ipInspectInspectionGridData[this.domain.selectedRowIndex].result = currentEditorValue;

Fixes race condition where save operation would read stale grid data before
editor value was flushed, causing "just entered" data to disappear.

File: code/client/src/sm_client/app/components/ipInspect/ipInspectInspect/ipInspectInspect.component.ts
Lines: 1750-1758
Method: changedMemotext()

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

---

### Commit 3: Frontend - Implement RI-Pattern Selective Updates

```
TFS-2572195: Apply RI selective field update pattern with index-based matching

Refactor save response handling to use RI-style selective field updates that
preserve user-entered data while updating server-calculated fields. Uses
index-based matching (O(n)) optimized for IP's in-order response guarantee.

Key Changes:
- Store object references BEFORE save using originalGridRowReferences array
- Update ONLY server-calculated fields: resultMtsn, resultAttachmentGrp,
  kQualityIndex, fValue, critIs100PctRequired, mean
- PRESERVE user-entered fields: measure, passQty, failQty, attribute
- Use index-based correlation (request[i] → response[i])
- Maintain UI binding by keeping same object references

Aligns with TFS-2559328 RI pattern philosophy but optimized for IP inspection:
- RI uses key-based matching (O(n²)) for out-of-order responses
- IP uses index-based matching (O(n)) for in-order responses
- Both preserve user data, update only server-calculated fields

Replaces complex nested-loop key-matching with simple index-based approach,
improving performance from O(n²) to O(n) while maintaining data integrity.

File: code/client/src/sm_client/app/components/ipInspect/ipInspectInspect/ipInspectInspect.component.ts
Lines: 1985-2067
Method: saveInspectionRow()

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

---

### Commit 4: Backend - Add Transaction Management

```
TFS-2572195: Add @Transactional to saveInspectionRow for transaction safety

Wrap inspection save operation in database transaction to ensure atomic
execution of all database operations. This prevents partial saves where some
criteria rows commit and others fail, leaving data in inconsistent state.

Added @Transactional annotation to:
  public SaveInspectionRowRequestDTO saveInspectionRow(...)

Transaction ensures:
- Atomicity: All operations succeed or all fail together
- Consistency: Database always in valid state
- Isolation: Concurrent saves don't interfere
- Durability: Once committed, data is permanent
- Automatic Rollback: Any exception triggers full rollback

Prevents scenarios where:
- Criteria rows 1-2 save but row 3 fails due to constraint violation
- Inspection status updates but criteria inserts fail
- Network interruption leaves partial data committed
- Concurrent edits create mixed data from multiple users

File: code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/InspectionService.java
Lines: Added @Transactional annotation
Method: saveInspectionRow()

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

---

## Option 3: Two-Commit Strategy (Frontend + Backend)

### Commit 1: Frontend Fixes

```
TFS-2572195: Fix inspection data loss with RI-pattern selective updates

Fixed multiple data synchronization issues causing user-entered inspection
data to be lost during save operations.

Changes:
1. Prevent default memo text overwrite (loadInspectionData, line 1712-1713)
   - Add explicit empty check before fetching default text
   - Only load defaults when result is truly empty

2. Add explicit editor synchronization (changedMemotext, line 1750-1758)
   - Sync editor value to grid before validation/save
   - Prevent race condition with stale grid data

3. Implement RI-pattern selective field updates (saveInspectionRow, line 1985-2067)
   - Store object references before save
   - Update ONLY server-calculated fields (resultMtsn, kQualityIndex, mean, etc.)
   - PRESERVE user-entered fields (measure, passQty, failQty, attribute)
   - Use index-based matching (O(n)) for in-order responses
   - Align with TFS-2559328 RI pattern philosophy

Technical Details:
- Maintains UI binding by preserving object references
- Optimized from O(n²) to O(n) using index-based correlation
- Compatible with Receiving Inspection pattern (TFS-2559328)

File: code/client/src/sm_client/app/components/ipInspect/ipInspectInspect/ipInspectInspect.component.ts
Lines Changed: ~90 lines across 3 methods

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

---

### Commit 2: Backend Transaction Safety

```
TFS-2572195: Add @Transactional to saveInspectionRow for transaction safety

Wrap inspection save operation in database transaction to ensure ACID compliance
and prevent partial saves where some criteria commit and others fail.

Added @Transactional annotation to prevent scenarios:
- Row 3 fails but rows 1-2 already committed → inconsistent state
- Network drops mid-save → partial data persisted
- Concurrent edits → interleaved commits with mixed data

Transaction ensures all database operations succeed together or all fail with
automatic rollback, maintaining data consistency.

File: code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/InspectionService.java
Method: saveInspectionRow()

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

---

## Recommendation

**For Clean History:** Use **Option 2** (Multiple Focused Commits)
- Each commit addresses a single logical change
- Easy to review and understand
- Easy to cherry-pick or revert individual fixes
- Good for code archaeology later

**For Quick Integration:** Use **Option 1** (Single Comprehensive Commit)
- All changes in one commit
- Single merge, single review
- Easier for release management

**For Balanced Approach:** Use **Option 3** (Two-Commit Strategy)
- Separates frontend and backend concerns
- Can be deployed independently if needed
- Good compromise between granularity and simplicity

---

## Git Commands

### For Option 1 (Single Commit):
```bash
git add code/client/src/sm_client/app/components/ipInspect/ipInspectInspect/ipInspectInspect.component.ts
git add code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/InspectionService.java
git commit -m "TFS-2572195: Fix inspection data loss with RI-pattern selective updates and transaction safety" -m "[Full message from Option 1 above]"
```

### For Option 2 (Multiple Commits):
```bash
# Commit 1
git add code/client/src/sm_client/app/components/ipInspect/ipInspectInspect/ipInspectInspect.component.ts
git commit -m "TFS-2572195: Prevent default memo text from overwriting user-entered results" -m "[Message from Commit 1]"

# Commit 2
git add code/client/src/sm_client/app/components/ipInspect/ipInspectInspect/ipInspectInspect.component.ts
git commit --amend -m "TFS-2572195: Add explicit editor-to-grid sync in changedMemotext()" -m "[Message from Commit 2]"

# Note: For separate commits, stage changes incrementally using git add -p
# Or make changes sequentially and commit after each change

# Commit 3
[Stage saveInspectionRow changes]
git commit -m "TFS-2572195: Apply RI selective field update pattern with index-based matching" -m "[Message from Commit 3]"

# Commit 4
git add code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/InspectionService.java
git commit -m "TFS-2572195: Add @Transactional to saveInspectionRow for transaction safety" -m "[Message from Commit 4]"
```

### For Option 3 (Two Commits):
```bash
# Frontend commit
git add code/client/src/sm_client/app/components/ipInspect/ipInspectInspect/ipInspectInspect.component.ts
git commit -m "TFS-2572195: Fix inspection data loss with RI-pattern selective updates" -m "[Message from Option 3 Commit 1]"

# Backend commit
git add code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/InspectionService.java
git commit -m "TFS-2572195: Add @Transactional to saveInspectionRow for transaction safety" -m "[Message from Option 3 Commit 2]"
```
