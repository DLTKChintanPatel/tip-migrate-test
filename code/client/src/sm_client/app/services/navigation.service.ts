import { Injectable } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
/**
 * Navigation Service - Bridge between UI-Router and Angular Router during migration
 * 
 * This service provides compatibility methods to ease the transition from UI-Router
 * to Angular Router. It allows existing code to continue working while we migrate
 * individual modules.
 * 
 * Migration Status: Phase 1 - Foundation
 * Usage: Import this service to replace direct UI-Router $state service calls
 */
@Injectable({
  providedIn: 'root'
})
export class NavigationService {

  // State mapping from UI-Router state names to Angular Router paths
  // This will be populated as modules are migrated
  private readonly stateToRouteMap: { [key: string]: string } = {
    // Core application states (migrated in Phase 2C)
    'app': '/app',
    'app.dashboard': '/app/dashboard',
    'error': '/error',
    
    // Shop Floor Execution states
    'app.shopfloorexecution.sfelist': '/app/shop-floor-execution/list',
    'app.wostatus': '/app/work-order-status',
    'app.transfer': '/app/transfer',
    
    // Module states (gradually being migrated)
    'app.auditprocess.auditlist': '/app/audit-process/list',
    'app.correctiveaction.calist': '/app/corrective-action/list',
    'app.complainthandling.chlist': '/app/complaint-handling/list',
    'app.documentmanagement.dmprocess.dmlist': '/app/document-management/list',
    'app.ipinspect.ipinspectlist': '/app/ip-inspection/list',
    'app.nonconformance.nclist': '/app/nonconformance/list',
    'app.receivinginspection.receivinginspectionlist': '/app/receiving-inspection/list',
    
    // Supplier Management states
    'app.suppliermaster.supplierquery': '/app/supplier-master/query',
    'app.suppliermanagement.letterdistribution': '/app/supplier-management/letter-distribution',
    'app.suppliermanagement.purchasingdetail.gridview': '/app/supplier-management/purchasing-detail/grid-view',
    'app.suppliermanagement.supplierrecovery': '/app/supplier-management/supplier-recovery',
    'app.suppliermanagement.viewmonthlyresults.suppliergridview': '/app/supplier-management/monthly-results/grid-view',
    
    // Process and other modules
    'app.processmonthlyresults.receivingdelivery': '/app/process-monthly-results/receiving-delivery',
    'app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist': '/app/training-management/personnel-master/list',
    'app.inventorymaster.inventorymasterlist': '/app/inventory-master/list',
    'app.riskmanagement.rsklist': '/app/risk-management/list',
    
    // Document viewer
    'app.unauthorizeddocumentviewer.unauthorizeddocumentviewerquery': '/app/unauthorized-document-viewer/query'
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private location: Location
  ) {
    console.log('NavigationService initialized - UI-Router to Angular Router bridge');
  }

  /**
   * Navigate to a route using UI-Router state name (compatibility method)
   * This method allows existing UI-Router code to work during migration
   * 
   * @param stateName UI-Router state name
   * @param params State parameters
   * @param options Navigation options
   */
  goToState(stateName: string, params?: any, options?: any): Promise<boolean> {
    console.log(`NavigationService.goToState called with state: ${stateName}`, { params, options });
    
    // Check if this state has been migrated to Angular Router
    if (this.stateToRouteMap[stateName]) {
      const routePath = this.stateToRouteMap[stateName];
      return this.router.navigate([routePath], { 
        queryParams: params,
        ...options 
      });
    }
    
    // If not migrated yet, log and handle gracefully
    console.warn(`State '${stateName}' not yet migrated to Angular Router. Please migrate this route.`);
    
    // For now, navigate to app root as fallback
    // In a real migration, you might want to show a "feature under migration" message
    return this.router.navigate(['/app']);
  }

  /**
   * Get current state information (compatibility method)
   * Replaces UI-Router's $state.current functionality
   */
  getCurrentState(): any {
    // Convert current Angular route to UI-Router-like state object
    const url = this.router.url;
    const stateName = this.routeToStateName(url);
    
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
      ...this.route.snapshot.params,
      ...this.route.snapshot.queryParams
    };
  }

  /**
   * Check if a state exists (compatibility method)
   * Replaces UI-Router's $state.get() functionality
   */
  stateExists(stateName: string): boolean {
    return this.stateToRouteMap.hasOwnProperty(stateName);
  }

  /**
   * Navigate to a route using Angular Router (native method)
   * Use this method for new code written during/after migration
   */
  navigate(path: string[], extras?: any): Promise<boolean> {
    return this.router.navigate(path, extras);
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
   * Add a new state-to-route mapping (called during module migration)
   * This method is used internally as modules are migrated
   */
  addStateMapping(stateName: string, routePath: string): void {
    this.stateToRouteMap[stateName] = routePath;
    console.log(`Added state mapping: ${stateName} -> ${routePath}`);
  }

  /**
   * Convert Angular Router path to UI-Router state name
   * Used for backwards compatibility
   */
  private routeToStateName(route: string): string {
    // Convert route path back to state name format
    // Example: '/app/code-maintenance' -> 'app.codeMaintenance'
    
    if (route.startsWith('/app')) {
      return route.replace(/\//g, '.').substring(1);
    }
    
    return route;
  }

  /**
   * Get all available state mappings (for debugging)
   */
  getStateMappings(): { [key: string]: string } {
    return { ...this.stateToRouteMap };
  }

  /**
   * Log current migration status
   */
  logMigrationStatus(): void {
    console.log('UI-Router to Angular Router Migration Status:', {
      migratedStates: Object.keys(this.stateToRouteMap).length,
      mappings: this.stateToRouteMap
    });
  }
}