import { Injectable } from '@angular/core';
import { AngularDataService } from '../dataservice/angularDataService.service';

/**
 * Caches the feature-flag snapshot loaded once at app bootstrap (see app.config.ts).
 * Components and the *featureFlag directive read flags synchronously via isEnabled()
 * — no per-element HTTP call. Backed by the server's cached /featureflag/all endpoint.
 */
@Injectable({ providedIn: 'root' })
export class FeatureFlagService {

    private flags = new Map<string, boolean>();

    constructor(private angularDataService: AngularDataService) {}

    /**
     * Fetches all flags once and caches them. ALWAYS resolves (never rejects), so a
     * feature-flag-service outage cannot block app bootstrap — isEnabled() then simply
     * returns the caller's default.
     */
    loadAll(): Promise<void> {
        return new Promise<void>((resolve) => {
            this.angularDataService.getAllFeatureFlags().subscribe({
                next: (res: any) => {
                    const data = (res && res.body) ? res.body : {};
                    this.flags.clear();
                    Object.keys(data).forEach(key => this.flags.set(key, this.toBoolean(data[key])));
                    resolve();
                },
                error: () => resolve()
            });
        });
    }

    /** Synchronous flag read. Returns defaultValue when the flag isn't in the snapshot. */
    isEnabled(flagKey: string, defaultValue: boolean = false): boolean {
        return this.flags.has(flagKey) ? this.flags.get(flagKey)! : defaultValue;
    }

    private toBoolean(value: any): boolean {
        if (typeof value === 'boolean') { return value; }
        if (typeof value === 'string') { return value.trim().toLowerCase() === 'true'; }
        return false;
    }
}
