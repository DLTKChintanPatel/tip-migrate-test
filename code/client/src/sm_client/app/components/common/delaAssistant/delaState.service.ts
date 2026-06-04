import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";

/**
 * DELA Installed-State Service
 *
 * Shared singleton holding the current "DELA enabled" status as observed via the
 * server-side endpoint /sm/dela/admin/batch/config/enabled. The endpoint reflects
 * G_SETUP.DELA_ENABLED, which is reconciled at server startup against the install-
 * time choice in dela.properties.
 *
 * Used to gate:
 *  - The DELA chat icon in the application header (app.component)
 *  - The DELA tab in Global Product Parameters (globalProductParameters.domain)
 *
 * State semantics:
 *  - null  → not yet loaded. Consumers should treat this as "hidden / not visible"
 *            to avoid a flash where the DELA UI appears momentarily, then vanishes.
 *  - true  → DELA is installed and enabled. UI elements are shown.
 *  - false → DELA is not installed (or admin disabled at runtime). UI elements
 *            are hidden.
 *
 * @author Ramesh Kumar S
 * @since 2026-06-04
 */
@Injectable({ providedIn: "root" })
export class DelaStateService {
    private state$ = new BehaviorSubject<boolean | null>(null);

    /**
     * Push the latest known DELA enabled state. Called by app.component after
     * a successful loadDelaEnabledStatus() and on every dela-status-changed event.
     */
    setEnabled(enabled: boolean): void {
        this.state$.next(enabled);
    }

    /**
     * Returns true only when the loaded state is confirmed true.
     * Returns false while loading (null) or when confirmed false.
     * Use this from synchronous visibility checks (e.g., tab isVisible callbacks).
     */
    isEnabled(): boolean {
        return this.state$.value === true;
    }

    /**
     * Observable stream of state changes, including null while loading.
     * Use this for reactive contexts that should react to runtime changes.
     */
    state(): Observable<boolean | null> {
        return this.state$.asObservable();
    }
}
