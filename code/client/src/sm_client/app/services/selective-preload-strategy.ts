import { Injectable, inject } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, of, timer } from 'rxjs';
import { mergeMap } from 'rxjs/operators';
import { UserService } from '../common/user/user.service';

/**
 * Selective preloading strategy that preloads routes based on:
 * 1. Routes marked with data.preload = true
 * 2. Routes marked with data.preloadDelay for delayed preloading
 * 3. User permissions (data.preloadPermission) - only preload if user has access
 * 4. Common/critical routes that are frequently accessed
 */
@Injectable({
  providedIn: 'root'
})
export class SelectivePreloadStrategy implements PreloadingStrategy {
  private userService = inject(UserService);

  // Track preloaded routes for debugging
  private preloadedRoutes: string[] = [];
  private skippedRoutes: string[] = [];

  preload(route: Route, load: () => Observable<any>): Observable<any> {
    // Check if route has preload flag
    if (route.data && route.data['preload']) {
      const delay = route.data['preloadDelay'] || 0;
      const routePath = route.path || 'unknown';
      const permissionKey = route.data['preloadPermission'];

      // Check if route requires permission check
      if (permissionKey) {
        if (!this.hasPermission(permissionKey)) {
          console.log(`Skipping preload for route: ${routePath} (no permission: ${permissionKey})`);
          this.skippedRoutes.push(routePath);
          return of(null);
        }
      }

      console.log(`Preloading route: ${routePath}${delay > 0 ? ` (after ${delay}ms)` : ''}${permissionKey ? ` (permission: ${permissionKey})` : ''}`);
      this.preloadedRoutes.push(routePath);

      // Preload after specified delay (or immediately if delay is 0)
      return timer(delay).pipe(
        mergeMap(() => load())
      );
    }

    // Don't preload routes without the flag
    return of(null);
  }

  /**
   * Check if user has permission to access a route
   *
   * Supports two modes:
   * 1. Module-level check: Pass a module code (e.g., 'NC', 'CA', 'DM')
   *    - Checks if user has access to ANY feature in that module
   *    - Similar to app.component.ts hasModuleAccess() logic
   *
   * 2. Specific permission check: Pass a specific key (e.g., 'NCfrmNcProcess65')
   *    - Checks if user has access to that specific menu item
   *
   * @param permissionKey The module code or specific permission key to check
   * @returns true if user has access (accessType == 'E' or 'V'), false otherwise
   */
  private hasPermission(permissionKey: string): boolean {
    const userData = this.userService.userData;

    // If no user data yet, deny access
    if (!userData || !userData.menuAccessMap) {
      return false;
    }

    // Check if this is a module-level check (short code like 'NC', 'CA', 'DM', etc.)
    // Module codes are typically 2-4 characters and don't contain 'frm'
    const isModuleCode = permissionKey.length <= 4 && !permissionKey.includes('frm');

    if (isModuleCode) {
      // Module-level check: Check if user has access to ANY feature in this module
      return this.hasModuleAccess(permissionKey);
    } else {
      // Specific permission check: Check the exact key
      const menuItem = userData.menuAccessMap[permissionKey];

      // If menu item doesn't exist, deny access
      if (!menuItem) {
        return false;
      }

      // Check if accessType is 'E' (Edit) or 'V' (View)
      // Deny if accessType is 'N' (No access) or undefined
      return menuItem.accessType === 'E' || menuItem.accessType === 'V';
    }
  }

  /**
   * Check if user has access to any feature within a module
   * This replicates the logic from app.component.ts hasModuleAccess()
   *
   * @param moduleCode The module code (e.g., 'NC', 'CA', 'DM', 'RI', etc.)
   * @returns true if user has access to at least one feature in the module
   */
  private hasModuleAccess(moduleCode: string): boolean {
    const userData = this.userService.userData;

    if (!userData || !userData.menuAccessMap) {
      return false;
    }

    // Iterate through all menu items and check if any belong to this module
    // and have Edit or View access
    for (const key in userData.menuAccessMap) {
      const menuItem = userData.menuAccessMap[key];

      // Check if this menu item belongs to the module
      // Menu items for a module typically start with the module code (e.g., 'NCfrm...', 'CAfrm...', etc.)
      if (key.startsWith(moduleCode)) {
        // Check if user has Edit or View access (not No access)
        if (menuItem.accessType === 'E' || menuItem.accessType === 'V') {
          return true; // Found at least one accessible item in this module
        }
      }
    }

    // No accessible items found in this module
    return false;
  }

  getPreloadedRoutes(): string[] {
    return this.preloadedRoutes;
  }

  getSkippedRoutes(): string[] {
    return this.skippedRoutes;
  }
}
