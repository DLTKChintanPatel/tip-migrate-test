# Feature Flags in TIP — On-Prem Developer Guide

A self-contained guide for developers working on **on-prem / local** TIP installs, where feature
flags are driven by a **properties file** rather than the SST/LaunchDarkly cloud service.

> For the cloud/SST workflow (dashboard, tenants, targeting, scheduling/caching), see
> [`feature-flags-cloud.md`](./feature-flags-cloud.md); for the full reference (infrastructure,
> Terraform, QE), see [`feature-flags.md`](./feature-flags.md). This document covers **on-prem mode only**.

---

## Table of Contents
1. [How on-prem mode works](#how-on-prem-mode-works)
2. [The properties file](#the-properties-file)
3. [Using a flag (step by step)](#using-a-flag-step-by-step)
4. [Changing a flag value at runtime](#changing-a-flag-value-at-runtime)
5. [Troubleshooting](#troubleshooting)
6. [Quick reference](#quick-reference)

---

## How on-prem mode works

The **same `FeatureFlagService`** runs in both cloud and on-prem; it picks its source
**automatically from `featureflag.uri`**:

- `featureflag.uri` **is set** → cloud / SST mode (see `feature-flags.md`).
- `featureflag.uri` is **blank** → **on-prem / local mode** (this guide).

In on-prem mode:
- Flag values are read from **`featureflag.properties`** on the classpath.
- **No** SST, **no** token, **no** HTTP, **no** scheduled refresh, **no** tenant or targeting.
- A flag **not listed** in the file resolves to the **default passed in code** (`isEnabled(key, default)`).

That's the whole model: *the file (or the code default) is the value.*

---

## The properties file

| | |
|---|---|
| **Source (edit here)** | `code/server/TipQAWeb/src/main/resources/featureflag.properties` |
| **Deployed (runtime)** | `WEB-INF/classes/featureflag.properties` inside the exploded WAR |
| **Format** | one line per flag — `<flagKey>=true|false` |

```properties
# featureflag.properties (on-prem)
com.deltek.tip.nc.2577001=true
com.deltek.tip.sample.123456=false
```

### Two files — who edits which

| File | Edited by | Holds |
|---|---|---|
| `featureflag.properties` | **Developers** — local testing | dev/test values |
| `featureflag.properties.prod` | **Release owner** — what ships to customers | production values |

At build time the build **copies `.prod` over `featureflag.properties`**, so customers always get the
release owner's production values. Keep the **same flag keys in both files** (only the values differ).

> Developers: only commit dev values to `featureflag.properties`; the release owner owns `.prod`.
> If you run the full build locally it overwrites `featureflag.properties` with the prod values —
> don't commit that (`git checkout` it).

Why `WEB-INF/classes` and not `WEB-INF/`: it's a **classpath resource**, and the code loads it via
`getResourceAsStream("/featureflag.properties")`. Maven puts `src/main/resources` content onto the
classpath (`WEB-INF/classes`), which is exactly where the classpath root is.

> ⚠️ A rebuild/redeploy **overwrites** the deployed copy from the source file. If you hand-edit
> `WEB-INF/classes/featureflag.properties` directly, also change `src/main/resources/...` or your
> edit is lost on the next redeploy.

---

## Using a flag (step by step)

### 1. Register the key (constants only — never a raw string)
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
> The two registries aren't linked — keep the key **string** byte-identical in both files.
> **Naming convention:** `com.deltek.tip.<ModuleName>.<TFSID>` (e.g. `com.deltek.tip.nc.2577001`).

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
Inject the cached `FeatureFlagService` and read synchronously (loaded once at bootstrap):
```ts
constructor(private flags: FeatureFlagService) {}
...
this.showNewThing = this.flags.isEnabled(FeatureFlagKeys.NC_LINKED_REDESIGN);
```
```html
<div *ngIf="showNewThing"> … new UI … </div>
```

### 4. Set the value
Add the line to `featureflag.properties` (see [Changing a flag value](#changing-a-flag-value-at-runtime)).
A flag you never add to the file just keeps its code default — which is fine.

### 5. Retire the flag
Remove the `if/else` / `isEnabled` calls, delete the constant from **both** `FeatureFlagKeys.java`
and `feature-flag-keys.ts`, remove the line from `featureflag.properties`, then redeploy.

> **Boolean only.** Both `isEnabled(key, default)` and the frontend cache deal in booleans
> (`true`/`false`, case-insensitive). String-valued flags aren't supported end to end.

---

## Changing a flag value at runtime

The file is read **once and cached for the JVM's lifetime** — this one-time load is the intended
behavior and is **consistent across all environments** (there is no per-call re-read). To change a
value:

1. Edit `featureflag.properties` (the **source** for redeploys; the deployed `WEB-INF/classes`
   copy for an already-running server).
2. **Restart** the server (or reload the webapp context).
3. **Reload the browser** — the frontend loads `/featureflag/all` once per session at bootstrap, so
   an already-open session keeps the old values until you log in / refresh again.

> A no-restart runtime-reload mechanism (re-read on change without a restart) may be added later —
> see the team's notes. Until then, a restart is required for an on-prem flag change to take effect.

---

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Edited `featureflag.properties`, value didn't change | Values cached once at startup | **Restart** the server. Confirm you edited the file the running server actually serves. |
| Flag always returns its default | Key not in the file, or typo in the key string | Add `<flagKey>=true|false`; verify the key matches `FeatureFlagKeys.java` exactly. |
| Edit lost after redeploy | You edited `WEB-INF/classes`, not the source | Edit `src/main/resources/featureflag.properties` too. |
| Frontend doesn't reflect the change | Frontend caches the snapshot at bootstrap | **Reload the browser** / re-login after the server picks up the new value. |
| No feature-flag log lines | Root appenders are ERROR-threshold; logger missing | Ensure the `com.tiptech.tipqaservices.service.featureflag` logger exists in the **deployed** `log4j2.xml` (auto-reloads ~120s). Only WARN+ is emitted. |
| Can't find the file in the WAR | Looking in `WEB-INF/` | It's at `WEB-INF/classes/featureflag.properties` (classpath resource). |

---

## Quick reference

- **Mode trigger:** `featureflag.uri` blank → on-prem.
- **Value source:** `featureflag.properties` (`WEB-INF/classes/`), else the code default.
- **Edit here:** `code/server/TipQAWeb/src/main/resources/featureflag.properties`.
- **Change takes effect:** after a **restart** + browser reload.
- **Gate code:** `featureFlagService.isEnabled(FeatureFlagKeys.X, default)` (boolean only).
- **Keys live in:** `FeatureFlagKeys.java` (backend) and `feature-flag-keys.ts` (frontend) — same string.
