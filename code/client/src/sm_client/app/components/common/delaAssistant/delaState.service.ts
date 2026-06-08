import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";

/**
 * DELA State Service — two independent signals.
 *
 * `installed` reflects the install-time choice captured in dela.properties →
 * dela.enabled. It can only change by re-running the TIPQA installer. Drives
 * Dela TAB visibility in Global Product Parameters: the tab is present whenever
 * DELA is installed, regardless of the admin's current runtime Enable/Disable.
 *
 * `enabled` reflects the runtime G_SETUP.DELA_ENABLED column, flipped by the
 * Enable/Disable buttons on the Setup tab. Drives Dela chat ICON visibility in
 * the application header: icon hides when admin disables, returns when enabled.
 *
 * Separation rationale:
 *  - If both were tied to the same signal, clicking Disable would hide the tab,
 *    leaving the admin with no UI path back to the Enable button.
 *  - Tying tab to install state keeps the tab reachable as long as the product
 *    is installed, so an admin can always re-enable.
 *
 * State semantics for both signals:
 *  - null  → not yet loaded; treat as "false / hidden" to avoid the brief flash
 *            where the DELA UI appears momentarily, then vanishes once the
 *            server response arrives.
 *  - true  → confirmed yes by server.
 *  - false → confirmed no by server.
 *
 * @author Ramesh Kumar S
 * @since 2026-06-04 (initial); split into install/runtime 2026-06-08
 */
@Injectable({ providedIn: "root" })
export class DelaStateService {
    private installed$ = new BehaviorSubject<boolean | null>(null);
    private enabled$ = new BehaviorSubject<boolean | null>(null);

    /**
     * Push the install-time choice (from dela.properties). Called by app.component
     * after loadDelaEnabledStatus(). Does NOT change in response to Enable/Disable
     * button clicks — only re-installation can change this.
     */
    setInstalled(installed: boolean): void {
        this.installed$.next(installed);
    }

    /**
     * Push the runtime enabled state (from G_SETUP.DELA_ENABLED). Called by
     * app.component after loadDelaEnabledStatus() and on every dela-status-changed
     * event triggered by Enable/Disable button clicks.
     */
    setEnabled(enabled: boolean): void {
        this.enabled$.next(enabled);
    }

    /**
     * Returns true only when DELA is confirmed installed.
     * Use for synchronous TAB visibility checks (e.g., GPP tab isVisible callback).
     */
    isInstalled(): boolean {
        return this.installed$.value === true;
    }

    /**
     * Returns true only when DELA is confirmed runtime-enabled.
     * Use for synchronous ICON-visibility-equivalent checks if needed.
     */
    isEnabled(): boolean {
        return this.enabled$.value === true;
    }

    /**
     * Observable streams. Use for reactive contexts that should re-render
     * when state changes (e.g., subscribing to refresh a tab strip).
     */
    installedState(): Observable<boolean | null> {
        return this.installed$.asObservable();
    }

    enabledState(): Observable<boolean | null> {
        return this.enabled$.asObservable();
    }
}
