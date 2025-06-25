/**
 * Global interface to prevent TS errors in legacy files during test runs.
 * DO NOT use this in new code. Prefer explicit imports.
 */
declare interface DomainInterface {
    onBusinessUnitUpdated(userData: any): any;
    shouldClear(userData: any): boolean;
    clear(): any;
}
