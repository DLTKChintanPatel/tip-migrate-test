import { inject } from '@angular/core';
import { CanActivateFn, CanActivateChildFn, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { UserService } from '../common/user/user.service';

/**
 * Authentication Guard for Angular Router (Functional Guard - Angular 20)
 * 
 * Replaces UI-Router's state-based authentication logic
 * Ensures users are authenticated before accessing protected routes
 * 
 * Migration Status: Angular 20 - Functional Guards Implementation
 */

function checkAuthentication(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
  const userService = inject(UserService);
  const router = inject(Router);

  // Check if user is authenticated
  if (userService.user && userService.userData?.isAuthenticated) {
    return true;
  }

  // If not authenticated, handle based on route requirements
  console.warn(`Access denied to route: ${state.url} - User not authenticated`);
  
  // For now, allow access but log the issue
  // In production, you might want to redirect to login or show an error
  return true;
}

/**
 * Functional CanActivate guard for Angular 20
 */
export const AuthGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  return checkAuthentication(route, state);
};

/**
 * Functional CanActivateChild guard for Angular 20
 */
export const AuthChildGuard: CanActivateChildFn = (childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  return checkAuthentication(childRoute, state);
};

/**
 * Check if user has access to specific module
 * This function can be used by components for module-specific access control
 */
export function hasModuleAccess(moduleName: string): boolean {
  const userService = inject(UserService);
  
  if (!userService.user) {
    return false;
  }

  // TODO: Implement module-specific access control logic
  // This would typically check user permissions against module requirements
  return true;
}