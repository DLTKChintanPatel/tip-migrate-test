# Feature Flags in TIP — Cloud / SST Developer Guide

A self-contained guide for developers working on **cloud / SaaS** TIP, where feature flags are
served by **SST's Feature Flag Service** (Deltek-hosted, backed by LaunchDarkly).

> For the on-prem / properties-file workflow, see
> [`feature-flags-onprem.md`](./feature-flags-onprem.md). For the full reference (infrastructure,
> Terraform, QE), see [`feature-flags.md`](./feature-flags.md). This document covers **cloud / SST
> mode only**.

---

## Table of Contents
1. [How cloud mode works](#how-cloud-mode-works)
2. [Scheduling & caching (the important part)](#scheduling--caching-the-important-part)
3. [Flow diagram](#flow-diagram)
4. [Configuration](#configuration)
5. [Using a flag (step by step)](#using-a-flag-step-by-step)
6. [Propagation delay (set expectations)](#propagation-delay-set-expectations)
7. [Verifying a flag](#verifying-a-flag)
8. [Troubleshooting](#troubleshooting)
9. [Quick reference](#quick-reference)

---

## How cloud mode works

The **same `FeatureFlagService`** runs in both cloud and on-prem; it picks its source
**automatically from `featureflag.uri`**:

- `featureflag.uri` **is set** → **cloud / SST mode** (this guide).
- `featureflag.uri` is **blank** → on-prem / local mode (see `feature-flags-onprem.md`).

In cloud mode:
- Flags are **created, targeted, and toggled in the SST / LaunchDarkly dashboard** — never in TIP.
- TIP only **reads** values. It authenticates to SST, fetches the whole flag set, and **caches it
  in memory**.
- The browser never talks to SST directly — the OAuth credentials and tenant stay **server-side**.
- If SST is unreachable or a flag is missing, reads fall back to a **caller-supplied default** and
  the app keeps working. There is **no local kill switch** — on/off lives entirely in SST.

---

## Scheduling & caching (the important part)

TIP does **not** call SST on every flag check — that would be slow and hammer the service. Instead:

1. **Token:** TIP gets an OAuth2 client-credentials **access token**, caches it, and refreshes it
   **~30 seconds before expiry**. No token fetch per request.
2. **Scheduled refresh:** on **startup**, and then on a timer **every `featureflag.refresh.ms`
   (default 60s)**, TIP fetches the **entire flag set in one call**
   (`GET /flag-evaluation/variations/all`) and atomically replaces an **in-memory snapshot**.
3. **Keep-last-good:** if a refresh fails (SST blip, network), TIP **keeps the previous snapshot**
   rather than going blank.
4. **Reads are instant:** `isEnabled(key, default)` reads from the in-memory snapshot — no network
   call — so gating many call sites is cheap.
5. **Backstops:** if a key isn't in the snapshot yet (e.g. the brief warm-up window before the
   first refresh), TIP does a **one-off live single-flag lookup**; if that also fails, it returns
   the **default**. The service **never throws**.
6. **Frontend cache:** the Angular app loads the whole set **once at bootstrap** and reads it
   synchronously after that.

> Net effect: flag checks are essentially free, the app stays fast, and an SST outage degrades
> gracefully to defaults instead of breaking.

---

## Flow diagram

```
   PM toggles flag
   in SST dashboard
   (LaunchDarkly)
        │
        ▼
 ┌──────────────────────────────  TIP BACKEND  ──────────────────────────────┐
 │                                                                            │
 │   ┌────────────────────┐                                                   │
 │   │  Get access token  │  cached, auto-refreshed ~30s before expiry        │
 │   └─────────┬──────────┘                                                   │
 │             │ uses token                                                   │
 │             ▼                                                               │
 │   ┌──────────────────────────────┐     every 60s + at startup              │
 │   │  SCHEDULED REFRESH (timer)    │◄────(featureflag.refresh.ms)            │
 │   │  GET all flags from SST       │                                         │
 │   └─────────┬────────────────────┘                                         │
 │             │ success → replace          failure → keep last-good           │
 │             ▼                                                               │
 │   ┌──────────────────────────────┐                                         │
 │   │  IN-MEMORY SNAPSHOT (cache)   │  { flagKey : true/false }               │
 │   └─────────┬────────────────────┘                                         │
 │             │ reads are instant (no network)                                │
 │             ▼                                                               │
 │   isEnabled("flag", default)                                               │
 │             │                                                               │
 │             └─ not in snapshot? → one-off live lookup → still nothing? → DEFAULT │
 └────────────────────────────────────────────────────────────────────────────┘
        ▲
        │ GET /featureflag/all  (ONE time, at app bootstrap)
        │
   Browser app  ──► caches the set ──► UI shows/hides features instantly
   (change shows after: backend refresh ≤60s  +  page reload)
```

---

## Configuration

The wrapper reads these Spring properties (all have safe defaults). In cloud they're injected from
env vars via `docker/entrypoint.sh` → `system.properties` → `@Value`.

| Property | Env var | Example |
|---|---|---|
| `featureflag.uri` | `FEATUREFLAG_URI` | `https://featureflag.pre-1.deltek.cloud` |
| `featureflag.token.url` | `FEATUREFLAG_TOKEN_URL` | `…/realms/deltek-products/protocol/openid-connect/token` |
| `featureflag.client.id` | `FEATUREFLAG_CLIENT_ID` | `tip-featureflag-application-client` |
| `featureflag.client.secret` | `FEATUREFLAG_CLIENT_SECRET` | *(secret — from the APEX-provisioned k8s secret)* |
| `featureflag.tenant.id` | `FEATUREFLAG_TENANT_ID` | the **customer** (e.g. `test-customer-1`) |
| `featureflag.application.id` | `FEATUREFLAG_APPLICATION_ID` | `deltek-tip` |
| `featureflag.timeout.seconds` | `FEATUREFLAG_TIMEOUT_SECONDS` | `5` |
| `featureflag.refresh.ms` | `FEATUREFLAG_REFRESH_MS` | `60000` (lower for demos, e.g. `5000`) |

- **Tenant** is the isolation boundary for evaluation — in cloud it's the **customer**. A flag must
  be **targeted to this tenant + application `deltek-tip`** in SST or it returns the default.
- Cloud credentials come from the APEX-provisioned Kubernetes secret (same namespace as the pod).

---

## Using a flag (step by step)

### 1. Create the flag in SST
Create it in the dashboard with key `com.deltek.tip.<ModuleName>.<TFSID>` (e.g.
`com.deltek.tip.nc.2577001`). Leave it **OFF**.

### 2. Register the key (constants only — never a raw string)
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
> The two registries aren't linked — keep the key **string** byte-identical in both files **and** in SST.

### 3. Gate backend code
```java
@Autowired private FeatureFlagService featureFlagService;
...
if (featureFlagService.isEnabled(FeatureFlagKeys.NC_LINKED_REDESIGN, false)) {
    // new behavior
} else {
    // existing behavior
}
```

### 4. Gate frontend code
```ts
constructor(private flags: FeatureFlagService) {}
...
this.showNewThing = this.flags.isEnabled(FeatureFlagKeys.NC_LINKED_REDESIGN, false);
```
```html
<div *ngIf="showNewThing"> … new UI … </div>
```

### 5. Choose the default deliberately
The default is what runs when the flag is off **or SST is unreachable** — make it the **safe/current**
behavior. Pick the default that lands the fallback on the *existing* behavior:
- New feature → default **`false`** (new behavior in the `true` branch → stays off).
- Hiding/altering an existing element → default **`true`** (existing element in the `true` branch → stays as-is).
- ⚠️ Never default a **security/authorization** gate to "open" — an SST outage would fail open.

### 6. Deploy & roll out
Deploy with the flag OFF, then toggle it on (gradually) in the SST dashboard — **no redeploy**.
(Code changes need an image rebuild; flag *toggles* do not.)

### 7. Retire the flag
Remove the `if/else` / `isEnabled` calls, delete the constant from **both** `FeatureFlagKeys.java`
and `feature-flag-keys.ts`, redeploy, **then** archive the flag in SST (code first, so no deployed
code references a key that disappeared).

> **Boolean only.** Both `isEnabled(key, default)` and the frontend cache deal in booleans. String
> flags aren't supported end to end.

---

## Propagation delay (set expectations)

A dashboard toggle is **not** instant. It becomes visible after:

```
backend snapshot refresh (≤ featureflag.refresh.ms, default 60s)  →  browser reload
```

The frontend cache loads once per session, so the user must reload. For demos, lower
`FEATUREFLAG_REFRESH_MS` (e.g. `5000`); keep ~60s in real environments so SST isn't called too often.

---

## Verifying a flag

### A. What TIP currently sees (the cached snapshot)
From a **logged-in browser session**, open `GET https://<tip-host>/TipQAWeb/featureflag/all` — it
returns the full `{flagKey: value}` map TIP is serving right now. (Session-authenticated; use a
logged-in browser, not a token-only call.)

### B. Directly against SST (bypasses TIP)
```bash
TOKEN=$(curl -s 'https://apex-authn.<env>.deltek.cloud/realms/deltek-products/protocol/openid-connect/token' \
  --data-urlencode grant_type=client_credentials \
  --data-urlencode client_id=tip-featureflag-application-client \
  --data-urlencode client_secret=<secret> | jq -r .access_token)

curl "https://featureflag.<env>.deltek.cloud/flag-evaluation/boolean-variation?flag_key=<KEY>" \
  -H "tenant-id: <customer>" -H "application-id: deltek-tip" -H "Authorization: Bearer $TOKEN"
```

### Environments
| Env | Feature Flag URL |
|---|---|
| AutoQA (int-1) | `https://featureflag.int-1.deltek.cloud` |
| Pre-prod (pre-1) | `https://featureflag.pre-1.deltek.cloud` |
| Performance (perf-1) | `https://featureflag.perf-1.deltek.cloud` |
| Production (iad) | `https://featureflag.iad.deltek.cloud` |

---

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Flag always returns its default | Flag missing/off, or **targeting ≠ this env's tenant + `deltek-tip`** | Create/enable + target it in SST (tenant = the customer). Confirm via `/featureflag/all` or direct SST. |
| Toggle takes a while to appear | 60s backend cache + per-session frontend cache | Wait ≤ `featureflag.refresh.ms`, then **reload**. Lower `FEATUREFLAG_REFRESH_MS` for demos. |
| `system.properties` shows empty `featureflag.*` | `FEATUREFLAG_*` not passed to the container | Set them in `.env` **and** list them in `docker-compose.yml` `environment:`; restart. |
| Token fetch fails | Wrong `token.url` / creds | Check the values; look for a `Feature flag … failed` / `returned HTTP` **WARN** in `app.log`. |
| No feature-flag log lines | Root appenders are ERROR-threshold; logger missing | Ensure the `com.tiptech.tipqaservices.service.featureflag` logger exists in the deployed `log4j2.xml` (auto-reloads ~120s). Only WARN+ is emitted. |
| `500` on `/api/**` | `/api/**` requires a JWT | Use a Bearer token, or the session path `/featureflag/all`. |

---

## Quick reference

- **Mode trigger:** `featureflag.uri` set → cloud / SST.
- **Source of truth:** SST dashboard (LaunchDarkly). TIP is read-only.
- **Caching:** in-memory snapshot, refreshed **every 60s** (`featureflag.refresh.ms`) + on startup; keep-last-good on failure; token cached/refreshed ~30s early.
- **Reads:** `isEnabled(key, default)` from snapshot (instant); live lookup on miss; **default** if all else fails — never throws.
- **Change takes effect:** dashboard toggle → backend refresh (≤60s) → browser reload. No redeploy.
- **Keys live in:** `FeatureFlagKeys.java` (backend) and `feature-flag-keys.ts` (frontend) — same string as SST.
