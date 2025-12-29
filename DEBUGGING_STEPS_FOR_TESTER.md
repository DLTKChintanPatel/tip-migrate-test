# Debugging Steps for "Insert Link/Image Disabled" Issue

## For the Tester Experiencing the Issue

Since it works for other QE members but not for you, this is likely an **environment/deployment issue**.

---

## Step 1: Verify Which Environment You're Testing On

**Action:** Check the URL you're accessing

```
Working QE's environment: _________ (get from working QE)
Your environment:         _________ (check your browser URL)
```

**Possible Issue:** You might be on a different server that doesn't have the fix deployed yet.

---

## Step 2: Check Build Version and Date

**Action:** In the application:
1. Look at bottom of page or About section
2. Note the **Build Date** and **Version**

```
Expected build date: December 9, 2025 or later (after PR 180522 merge)
Your build date:     _________

Expected to contain: PR 180522 / Commit 243749f96e9 / TFS-2528907
```

**If your build is older than Dec 9, 2025** → The fix hasn't been deployed to your environment

---

## Step 3: Check Browser Console for Errors

**Action:** Open DevTools and check for errors

### 3.1 Open Browser Console
- **Chrome/Edge:** Press `F12` → Click "Console" tab
- Or: Right-click page → "Inspect" → "Console" tab

### 3.2 Clear Console and Reproduce Issue
1. Clear console (trash icon)
2. Open NC record → Click zoom icon → Click "Insert Image"
3. Look for **red error messages**

### 3.3 Check for Specific Errors

Look for these error patterns:
```
❌ "removeNegativeTabIndexFromExistingModals is not defined"
❌ "Cannot read property 'removeAttr' of undefined"
❌ "$ is not defined"
❌ Any errors mentioning "tipZoomMemoForm" or "htmlComponentUtils"
```

**Screenshot the errors and share with dev team**

---

## Step 4: Verify JavaScript is Executing

**Action:** Run diagnostic command in browser console

### 4.1 Open Console (F12)

### 4.2 Paste and Run This Command:
```javascript
// Check if fix functions exist
console.log("=== TFS-2528907 Fix Diagnostic ===");
console.log("1. jQuery available?", typeof $ !== 'undefined');
console.log("2. removeNegativeTabIndexFromExistingModals exists?",
    typeof removeNegativeTabIndexFromExistingModals !== 'undefined');
console.log("3. Modal elements found?", $('.modal').length);
console.log("4. Visible modals found?", $('.modal:visible').length);
console.log("5. Modals with tabindex=-1?", $('.modal:visible[tabIndex=-1]').length);
console.log("=== End Diagnostic ===");
```

### 4.3 Expected Output (if fix is deployed):
```
=== TFS-2528907 Fix Diagnostic ===
1. jQuery available? true
2. removeNegativeTabIndexFromExistingModals exists? true  ← Should be true
3. Modal elements found? 1 (or more)
4. Visible modals found? 0 (when no modal open)
5. Modals with tabindex=-1? 0 (when no modal open)
=== End Diagnostic ===
```

### 4.4 If Output Shows:
```
2. removeNegativeTabIndexFromExistingModals exists? false  ← Function missing!
```
**→ The fix is NOT deployed to your environment**

---

## Step 5: Manual Verification Test

**Action:** If function exists, test it manually

### 5.1 Open zoom modal
1. Open NC record
2. Click zoom (fullscreen) icon
3. Modal should be open

### 5.2 Run this in console:
```javascript
// Manual test of the fix
console.log("Before fix:");
console.log("Modals with tabindex=-1:", $('.modal:visible[tabIndex=-1]').length);

// Apply fix manually
$('.modal:visible[tabIndex=-1]').removeAttr('tabindex');

console.log("After fix:");
console.log("Modals with tabindex=-1:", $('.modal:visible[tabIndex=-1]').length);
console.log("Fix applied! Now try Insert Image.");
```

### 5.3 Now Try Insert Image
- Click "Insert Image" button
- Try typing in URL field

**If it works now** → Confirms the fix logic is correct but the automatic trigger isn't working

---

## Step 6: Compare with Working QE's Environment

**Action:** Ask the working QE to share:

1. **Environment URL:** _____________
2. **Build date/version:** _____________
3. **Browser Console diagnostic output:** (Step 4.2 results)

**Compare with your environment** → If different, this confirms deployment issue

---

## Step 7: Network/Cache Verification (Already Done)

✅ You already tried:
- Clearing cache
- Incognito mode
- Different browsers (Chrome, Edge)
- Different modules (NC, CA, AM)

Since these didn't help, this confirms it's **NOT a browser/cache issue**.

---

## Expected Root Cause

Based on the symptoms, most likely causes:

### 1. **Fix Not Deployed to Your Environment** (90% probability)
- Working QE is on Server A (has PR 180522)
- You are on Server B (doesn't have PR 180522 yet)
- **Solution:** Wait for deployment, or ask to test on Server A

### 2. **Stale JavaScript Bundle** (5% probability)
- Browser is serving old cached JavaScript files
- Hard refresh isn't clearing the cached bundle
- **Solution:** Ask dev team to bust cache (change bundle filename/version)

### 3. **Build/Compilation Issue** (3% probability)
- The fix was merged but deployment failed on your server
- **Solution:** Dev team needs to redeploy

### 4. **Network Proxy/CDN Caching** (2% probability)
- Corporate proxy is caching old version
- **Solution:** Contact IT or wait for proxy cache to expire

---

## Report Back to Dev Team

**Please provide:**

1. ✅ Environment URL you're testing on
2. ✅ Build date/version (from Step 2)
3. ✅ Console errors (from Step 3)
4. ✅ Diagnostic command output (from Step 4)
5. ✅ Working QE's environment details (from Step 6)
6. ✅ Result of manual test (from Step 5)

**Format:**
```
Environment: [your URL]
Build Date: [date from app]
Build Version: [version from app]

Console Errors:
[paste any red errors]

Diagnostic Output:
[paste output from Step 4.2]

Manual Test Result:
[did Step 5 work? yes/no]

Working QE Environment:
URL: [their URL]
Build: [their build date]
```

---

## Quick Fix (Temporary Workaround)

**If you need to test urgently while waiting for deployment:**

### Manual Unlock Script
1. Open zoom modal
2. Open browser console (F12)
3. Paste this script:
```javascript
// Temporary manual fix - run after opening zoom modal, before clicking Insert Image
(function() {
    console.log("Applying manual tabindex fix...");
    $('.modal:visible[tabIndex=-1]').removeAttr('tabindex');
    console.log("✅ Fix applied! Now click Insert Image and try typing.");
})();
```
4. Press Enter
5. Now click "Insert Image" → should work

**Note:** You'll need to run this script each time you open the zoom modal.

---

## Contact

If issue persists after checking all steps above, contact:
- **Developer:** Md. Habibur Rahman
- **Include:** All diagnostic information from this document
