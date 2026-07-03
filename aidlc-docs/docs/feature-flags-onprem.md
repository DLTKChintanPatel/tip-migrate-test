# Feature Flags in TIP — On-Prem Developer Guide

A self-contained guide for **on-prem** TIP installs. On-prem normally runs in **local (file) mode**:
feature-flag values come from `featureflag.properties`.

---

## Table of Contents
1. [How on-prem (local) mode works](#how-on-prem-local-mode-works)
2. [The two featureflag.properties copies](#the-two-featureflagproperties-copies)
3. [Disabling a flag for one customer (override)](#disabling-a-flag-for-one-customer-override)
4. [Using a flag (step by step)](#using-a-flag-step-by-step)
5. [Feature flag process (develop → release)](#feature-flag-process-develop--release)
6. [When changes take effect](#when-changes-take-effect)
7. [Troubleshooting](#troubleshooting)
8. [Quick reference](#quick-reference)

---

## How on-prem (local) mode works

- Flag values are read from **`featureflag.properties`**.
- `isEnabled(flagKey)` returns `true` only when the flag is set `true`; a flag **not listed** in
  either file resolves to **false**.

---

## The two featureflag.properties copies

In local mode, flags are read from **two files**, and the external one **overrides** the bundled one
per-flag (same layering as `system.properties`):

| Copy | Location | Shipped by | Purpose |
|---|---|---|---|
| **Base (bundled)** | `WEB-INF/classes/featureflag.properties` (inside the WAR) | build / release | Defaults for the release. A certified feature's flag is turned **on** here. **Overwritten by every upgrade.** |
| **External (override)** | `<install dir>/TipQAWebMisc/featureflag.properties` | installer (blank) | **Blank by default. Survives restarts and MR upgrades.** Customer-specific overrides live here. |

**Precedence:** base loads first, then the external copy is overlaid — **external keys win**. The
external file is resolved via `TIPWEB_INSTALL_DIR` (`<TIPWEB_INSTALL_DIR>/TipQAWebMisc/featureflag.properties`),
mirroring how `system.properties` is layered (`PropertyUtil`).

Source of the base file (for developers): `code/server/TipQAWeb/src/main/resources/featureflag.properties`
(the build swaps `.prod` over it for release). The external file is created **blank** by the
installer and is never overwritten on upgrade.

---

## Disabling a flag for one customer (override)

This is the reason the external copy exists. When a released feature (flag `true` in the bundled
copy) causes problems for a specific customer:

1. On that customer's server, edit **`<install dir>/TipQAWebMisc/featureflag.properties`**:
   ```properties
   com.deltek.tip.sample.123456=false
   ```
2. **Restart Tomcat**.

The flag is now off **for that installation only**. The bundled WAR copy is untouched, and because
the external file lives outside the WAR (and is backed up/restored by the installer), the override
**survives the next MR upgrade** — the fix won't be silently undone.

---

## Using a flag (step by step)

### 1. Register the key (constant — never a raw string)
Backend — `FeatureFlagKeys.java`:
```java
/** TFS 2577001 — remove after GA. */
public static final String NC_LINKED_REDESIGN = "com.deltek.tip.nc.2577001";
```
Frontend (only if the UI uses it) — `feature-flag-keys.ts` (the **same string**):
```ts
export const FeatureFlagKeys = {
  NC_LINKED_REDESIGN: 'com.deltek.tip.nc.2577001',
} as const;
```
> Naming convention: `com.deltek.tip.<ModuleName>.<TFSID>`.

### 2. Gate backend code
```java
@Autowired private FeatureFlagService featureFlagService;
...
if (featureFlagService.isEnabled(FeatureFlagKeys.NC_LINKED_REDESIGN)) {
    // new behavior
} else {
    // existing behavior
}
```

### 3. Gate frontend code
```ts
constructor(private flags: FeatureFlagService) {}
...
this.showNewThing = this.flags.isEnabled(FeatureFlagKeys.NC_LINKED_REDESIGN);
```
```html
<div *ngIf="showNewThing"> … new UI … </div>
```

### 4. Set / retire the value
- **Set** (release default): add `flagKey=true|false` to the bundled `featureflag.properties`.
- **Retire**: remove the `isEnabled` calls + the key constants, and drop the line from the file.

> **One method, boolean only.** There is a single `isEnabled(flagKey)` — no default to pass. Returns
> `true` only when the flag is ON; `false` otherwise.

### 5. Update TFS comment
Update the flag details in the TFS comment under the respective work item.

---

## Feature flag process (develop → release)

The lifecycle of a flag, and who touches which file:

1. **Develop & gate the code.** The developer registers the flag key in `FeatureFlagKeys.java`
   (and `feature-flag-keys.ts` if the UI uses it) and gates the code with `isEnabled(KEY)`.

2. **Test locally — do NOT commit the flag file.** To try the feature, the developer edits the
   working **`featureflag.properties`** locally (flag `true`/`false`) and tests both paths. They
   **do not commit `featureflag.properties`** — only the code and the key constant are pushed.Update the flag details in the TFS comment under the respective work item.

3. **QE verifies on the server.** QE gets the list of flags from TFS and deploys the build to a test server and edits
   **`featureflag.properties`** from the deployed tomcat location **`<install dir>\TIPWEB\apache-tomcat\webapps\TipQAWeb\WEB-INF\classes\featureflag.properties`** , toggle the flag to true and restart the tomcat to verify the behavior.

4. **Certify → record in `.prod`.** Once a flag passes QE and is approved for a release, its
   production value is written into **`featureflag.properties.prod`** `(code/server/TipQAWeb/src/main/resources/featureflag.properties.prod)` and **`featureflag.properties`** `(code/server/TipQAWeb/src/main/resources/featureflag.properties)` — the release-owned
   "what ships" file, which **is** committed.

5. **Build ships** Fresh install build swaps `featureflag.properties.prod` over
   `featureflag.properties`, so the WAR (`WEB-INF/classes/featureflag.properties`) is built with the
   approved production values. This is the sense in which **`.prod` wins over the working file** —
   the build *replaces* it (it is not a runtime override).

6. **Customer override (post-release).** If a shipped flag misbehaves for one customer, support
   edits the external **`<install dir>/TipQAWebMisc/featureflag.properties`**, which overrides the
   bundled copy per-flag and survives restarts and MR upgrades — see
   [Disabling a flag for one customer](#disabling-a-flag-for-one-customer-override).


---

## When changes take effect

Both copies are read **once at startup** and cached (identical to `system.properties`), so **any**
flag-file change — bundled or external — takes effect only after a **Tomcat restart**.

| Change | To see it |
|---|---|
| Edit bundled `featureflag.properties` (dev) | rebuild/redeploy + restart |
| Edit external `TipQAWebMisc/featureflag.properties` (customer override) | **restart Tomcat** |
| Front-end reflects it | browser **reload / re-login** (the UI caches the snapshot at bootstrap) |

---

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Flag always returns false | Key not in either file (or typo), so it uses the code default | Add `flagKey=true` to the appropriate file; verify the key matches `FeatureFlagKeys` exactly |
| External override didn't take effect | Values cached at startup; or `TIPWEB_INSTALL_DIR` not set | **Restart** Tomcat; confirm `TIPWEB_INSTALL_DIR` points at the install dir and `TipQAWebMisc/featureflag.properties` exists |
| Override lost after MR upgrade | Edited the **bundled** copy instead of the external one | Edit `<install dir>/TipQAWebMisc/featureflag.properties` — only that copy survives upgrades |
| Front-end doesn't reflect the change | UI caches the snapshot at bootstrap | **Reload / re-login** after the server restart |
| No feature-flag log lines | Root appenders are ERROR-threshold | Ensure the `com.tiptech.tipqaservices.service.featureflag` logger exists in the deployed `log4j2.xml`; only WARN+ is emitted |

### Verify what TIP sees
From a **logged-in browser session**, open `http://<host>/TipQAWeb/featureflag/all` — it returns the
full `{flagKey: value}` map (in local mode, the merged base + external result). Session-authenticated.

---

## Quick reference

- **Mode:** `featureflag.uri` blank → local (file) mode; set → SST (see `feature-flags-cloud.md`).
- **Value source (local):** `WEB-INF/classes/featureflag.properties` (base) **+** `TipQAWebMisc/featureflag.properties` (external override, wins).
- **Customer override:** edit `<install dir>/TipQAWebMisc/featureflag.properties` → **restart Tomcat**. Survives MR upgrades; bundled copy does not.
- **Loaded:** once at startup (restart to apply) — same as `system.properties`.
- **Gate code:** `featureFlagService.isEnabled(KEY)` — single method, false unless the flag is ON.
- **Keys live in:** `FeatureFlagKeys.java` (backend) and `feature-flag-keys.ts` (frontend) — same string.
