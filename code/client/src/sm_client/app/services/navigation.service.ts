import { Injectable } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { ComponentReloadService } from './component-reload.service';
import { TipSharedService } from '../sharedTools/tipSharedService.service';
import { StateInfo, StateInfoService } from '../common/stateInfoService/stateInfoService.service';
/**
 * Navigation Service - Angular Router Utilities
 * 
 * This service provides Angular Router utilities and convenience methods for the TIP application.
 * Includes state-to-route mapping for legacy compatibility and modern Angular Router methods.
 * 
 * Features:
 * - Angular Router utility methods (navigate, navigateByUrl, goBack, reload)
 * - State-to-route mapping for legacy state name compatibility
 * - Current route and parameter access methods
 * - Integration with Angular Router guards and services
 * 
 * Usage Examples:
 *
 * Navigate using Angular Router paths (preferred)
 * navigationService.navigate(['/app/nonconformance/list'], {queryParams: {filter: 'active'}});
 * 
 * Navigate by URL
 * navigationService.navigateByUrl('/app/dashboard');
 * 
 * Get current route information
 * const currentState = navigationService.getCurrentState();
 * const params = navigationService.getCurrentParams();
 * 
 * Legacy state name to route conversion (for compatibility)
 * const route = this.convertStateToRoute('app.nonconformance.list');
 *
 * 
 * Integration Notes:
 * - Works with AuthGuard and ModuleAccessGuard for security
 * - Integrates with Angular Router for all navigation operations
 * - Supports lazy loading of all feature modules
 * - Maintains session state and user context
 */
@Injectable({
    providedIn: 'root'
})
export class NavigationService {

    // State mapping from UI-Router state names to Angular Router paths
    // Only contains exceptional cases that don't follow the standard dot-to-slash conversion
    // Standard conversions (e.g., app.dashboard → /app/dashboard) are handled by regex in getRouteForState()
    private readonly stateToRouteMap: Map<string, string> = new Map([
        // Case-sensitivity exception (calculateSr → calculatesr)
        ['app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult.calculateSr', '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitsrmonthlyresult/calculatesr'],

        // Job Code module (Access Control → Training Management redirects)
        ['app.jobcode', '/app/trainingmanagement/tmjobtype'],
        ['app.jobcode.jobcodequery', '/app/trainingmanagement/tmjobtype/tmjobtypequery'],
        ['app.jobcode.jobcodelist', '/app/trainingmanagement/tmjobtype/tmjobtypelist'],
        ['app.jobcode.jobcodeformview', '/app/trainingmanagement/tmjobtype/tmjobtypeformview'],

        // Personnel Class module (Access Control → Training Management redirects)
        ['app.personnelclass', '/app/trainingmanagement/tmpersonnelclass'],
        ['app.personnelclass.personnelclassquery', '/app/trainingmanagement/tmpersonnelclass/tmpersonnelclassquery'],
        ['app.personnelclass.personnelclasslist', '/app/trainingmanagement/tmpersonnelclass/tmpersonnelclasslist'],
        ['app.personnelclass.personnelclassformview', '/app/trainingmanagement/tmpersonnelclass/tmpersonnelclassformview'],

        // Personnel Type module (Access Control → Training Management redirects)
        ['app.personneltype', '/app/trainingmanagement/tmpersonneltype'],
        ['app.personneltype.personneltypequery', '/app/trainingmanagement/tmpersonneltype/tmpersonneltypequery'],
        ['app.personneltype.personneltypelist', '/app/trainingmanagement/tmpersonneltype/tmpersonneltypelist'],
        ['app.personneltype.personneltypeformview', '/app/trainingmanagement/tmpersonneltype/tmpersonneltypeformview'],

        // Form/FormView name mismatches
        ['app.chvoidcomplaint.chvoidcomplaintform', '/app/chvoidcomplaint/chvoidcomplaintformview'],
        ['app.cmvoid.cmvoidform', '/app/cmvoid/cmvoidformview'],
    ]);

    constructor(private router: Router, private route: ActivatedRoute, private location: Location,
        private componentReloadService: ComponentReloadService, public stateInfoService: StateInfoService
    ) {
        console.log('NavigationService initialized - Angular Router utilities ready');
    }

    /**
     * Get current state information (compatibility method)
     * Replaces UI-Router's $state.current functionality
     */
    getCurrentState(): any {
        // Convert current Angular route to UI-Router-like state object
        const url = this.router.url;
        const stateName = url;

        return {
            name: stateName,
            url: url,
            params: this.route.snapshot.queryParams,
            // Add other state properties as needed during migration
        };
    }

    /**
     * Get current route parameters (compatibility method)
     * Replaces UI-Router's $stateParams functionality
     */
    getCurrentParams(): any {
        return {
            ...this.stateInfoService.getCurrentStateParams()
        };
    }

    /**
     * Navigate to a URL using Angular Router (native method)
     */
    navigateByUrl(url: string, extras?: any): Promise<boolean> {
        return this.router.navigateByUrl(url, extras);
    }

    /**
     * Go back in browser history
     */
    goBack(): void {
        this.location.back();
    }

    /**
     * Reload current route (compatibility method)
     * Replaces UI-Router's $state.reload() functionality
     */
    reload(): Promise<boolean> {
        const currentUrl = this.router.url;
        return this.router.navigateByUrl('/', { skipLocationChange: true })
            .then(() => this.router.navigate([currentUrl]));
    }

    /**
     * Convert Angular Router path to UI-Router state name
     * Used for backwards compatibility
     */
    private routeToStateName(route: string): string {
        // Convert route path back to state name format
        //, Example: '/app/code-maintenance' -> 'app.codeMaintenance'

        if (route.startsWith('/app')) {
            return route.replace(/\//g, '.').substring(1);
        }

        return route;
    }

    /**
     * Get Angular Router path for a given UI-Router state name
     * @param stateName The UI-Router state name
     * @returns The corresponding Angular Router path
     */
    getRouteForState(stateName: string): string {
        // First check if we have a direct mapping
        const mappedRoute = this.stateToRouteMap.get(stateName);
        if (mappedRoute) {
            return mappedRoute;
        }

        // If no direct mapping, convert UI-Router format to Angular Router format
        // Convert dots to slashes: app.dashboard -> app/dashboard -> /app/dashboard
        let route = stateName.replace(/\./g, '/');

        // Ensure route starts with /
        if (!route.startsWith('/')) {
            route = '/' + route;
        }

        return route;
    }

    /**
     * Schedule component for reload on next navigation
     * Used for enterprise-level component reload management
     */
    scheduleComponentReload(url: string): void {
        const urlParts = url.split('/');
        const targetComponent = urlParts[urlParts.length - 1].split('?')[0];
        this.componentReloadService.addReloadTarget(targetComponent);
    }

    /**
     * Check if two URLs share the same parent (sibling routes)
     * Example: /app/charmanagement/query and /app/charmanagement/list → true
     */
    private hasSameParent(currentUrl: string, targetUrl: string): boolean {
        // Clean URLs (remove query params and fragments)
        const cleanCurrent = currentUrl.split('?')[0].split('#')[0];
        const cleanTarget = targetUrl.split('?')[0].split('#')[0];

        // Get parent paths by removing last segment
        const currentParent = cleanCurrent.substring(0, cleanCurrent.lastIndexOf('/'));
        const targetParent = cleanTarget.substring(0, cleanTarget.lastIndexOf('/'));

        // Return true if parents match and are not empty
        return currentParent === targetParent && currentParent.length > 0;
    }

    /**
     * Navigate to URL and reload specific component
     * Integrates with ComponentReloadService for targeted reloading
     */
    navigateWithReload(url: string, stateData?: any, inherit: boolean = true): Promise<boolean> {
        const [basePath] = url.split('?');
        // Schedule reload logic if needed
        this.scheduleComponentReload(basePath);
        const finalStateData = this.getStateData(basePath, stateData, inherit);
        return this.router.navigate([basePath], { state: finalStateData });
    }

    navigate(url: any[], queryParams?: any, inherit: boolean = true): Promise<boolean> {
        inherit!!;
        const targetUrl = Array.isArray(url) ? url.join('/') : url;
        const stateData = this.getStateData(targetUrl, queryParams, inherit);
        return this.router.navigate(url, { state: stateData });
    }

    getStateData(url: string, queryParams?: any, inherit: boolean = true): any {
        const currentUrl = this.router.url;
        const targetUrl = url;
        const storedParams = this.stateInfoService.getCurrentStateParams() || {};

        const newParams = queryParams || {};

        // Check if navigating between sibling routes
        const areSiblings = this.hasSameParent(currentUrl, targetUrl);

        let finalState: any;

        if (areSiblings || inherit) {
            finalState = {
                ...storedParams,  // Base: stored params
                ...newParams      // Override: new params
            };
        } else {
            finalState = { ...newParams };
        }
        return finalState;
    }
}