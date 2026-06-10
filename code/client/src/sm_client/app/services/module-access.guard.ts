import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { UserService } from '../common/user/user.service';

/**
 * Module Access Guard for Angular Router (Functional Guard - Angular 20)
 * 
 * Provides module-level access control for feature routes
 * Replaces UI-Router's state-based module access logic
 * 
 * Migration Status: Angular 20 - Functional Guards Implementation
 */

// Module access mapping - can be moved to configuration later
const moduleAccessMap: { [key: string]: string[] } = {
  'nonconformance': ['NC_ACCESS', 'NC_READ'],
  'corrective-action': ['CA_ACCESS', 'CA_READ'],
  'complaint-handling': ['CH_ACCESS', 'CH_READ'],
  'document-management': ['DM_ACCESS', 'DM_READ'],
  'risk-management': ['RSK_ACCESS', 'RSK_READ'],
  'ip-inspection': ['IP_ACCESS', 'IP_READ'],
  'receiving-inspection': ['RI_ACCESS', 'RI_READ'],
  'shop-floor-execution': ['SFE_ACCESS', 'SFE_READ'],
  'audit-process': ['AUDIT_ACCESS', 'AUDIT_READ'],
  'access-control': ['AC_ADMIN', 'AC_ACCESS'],
  'supplier-management': ['SPR_ACCESS', 'SPR_READ'],
  'advanced-product-quality': ['APQ_ACCESS', 'APQ_READ'],
  'failure-mode-effects': ['FME_ACCESS', 'FME_READ'],
  'statistical-process-control': ['SPC_ACCESS', 'SPC_READ'],
  'training-management': ['TM_ACCESS', 'TM_READ'],
  'code-maintenance': ['CM_ACCESS', 'CM_ADMIN'],
  'master-data': ['MD_ACCESS', 'MD_ADMIN']
};

/**
 * Check if current user has access to specified module
 */
function hasModuleAccess(moduleName: string, userService: UserService): boolean {
  // If no user, deny access
  if (!userService.user || !userService.userData?.isAuthenticated) {
    return false;
  }

  // Get required permissions for module
  const requiredPermissions = moduleAccessMap[moduleName];
  if (!requiredPermissions || requiredPermissions.length === 0) {
    // If no specific permissions defined, allow access for authenticated users
    return true;
  }

  // TODO: Implement actual permission checking logic
  // This would typically check user.permissions against requiredPermissions
  // For now, allow access for authenticated users
  return true;
}

/**
 * Functional CanActivate guard for module access control
 */
export const ModuleAccessGuard: CanActivateFn = (
    route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  // Public DM Viewer launched from the login page is intentionally unauthenticated
  // (app.config.ts skips the user fetch for this path), so skip module-access checks.
  if (state.url.includes('unauthorizeddocumentviewer')) {
    return true;
  }

  const userService = inject(UserService);
  const router = inject(Router);

  // Extract module name from route path
  const pathSegments = state.url.split('/').filter(segment => segment.length > 0);
  const moduleName = pathSegments.length > 1 ? pathSegments[1] : '';

  // Check module access
  if (hasModuleAccess(moduleName, userService)) {
    return true;
  }

  // Access denied - log and handle
  console.warn(`Module access denied: ${moduleName} for user: ${userService.loginId}`);
  
  // Navigate to dashboard or show access denied page
  router.navigate(['/app/dashboard']);
  return false;
};

/**
 * Get user's module permissions
 * This function can be used by components to show/hide UI elements
 */
export function getUserModulePermissions(): string[] {
  const userService = inject(UserService);
  
  if (!userService.user) {
    return [];
  }

  // TODO: Return actual user permissions from user data
  // This would come from the user's role/security group assignments
  return [];
}

/**
 * Check if user has specific permission
 */
export function hasPermission(permission: string): boolean {
  const userPermissions = getUserModulePermissions();
  return userPermissions.includes(permission);
}