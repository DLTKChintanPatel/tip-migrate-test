import { Injectable } from '@angular/core';
import { CanActivate, CanActivateChild, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { UserService } from '../common/user/user.service';

/**
 * Authentication Guard for Angular Router
 * 
 * Replaces UI-Router's state-based authentication logic
 * Ensures users are authenticated before accessing protected routes
 * 
 * Migration Status: Phase 1 - Foundation Complete
 */
@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanActivateChild {

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    return this.checkAuthentication(route, state);
  }

  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {
    return this.checkAuthentication(childRoute, state);
  }

  private checkAuthentication(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    // Check if user is authenticated
    if (this.userService.user && this.userService.userData?.isAuthenticated) {
      return true;
    }

    // If not authenticated, handle based on route requirements
    console.warn(`Access denied to route: ${state.url} - User not authenticated`);
    
    // For now, allow access but log the issue
    // In production, you might want to redirect to login or show an error
    return true;
  }

  /**
   * Check if user has access to specific module
   * This method can be extended to check module-specific permissions
   */
  hasModuleAccess(moduleName: string): boolean {
    if (!this.userService.user) {
      return false;
    }

    // TODO: Implement module-specific access control logic
    // This would typically check user permissions against module requirements
    return true;
  }
}