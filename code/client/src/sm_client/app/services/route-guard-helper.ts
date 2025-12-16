import { Routes, Route } from '@angular/router';
import { UnsavedChangesGuard } from './unsaved-changes.guard';

/**
 * Apply UnsavedChangesGuard to all routes that don't already have it
 *
 * The guard automatically allows navigation for:
 * - Components without cleanup() method
 * - Components with cleanup() but no unsaved changes
 *
 * Usage:
 * export const myRoutes: Routes = applyUnsavedChangesGuard(routes);
 */

/**
 * Apply UnsavedChangesGuard to all routes
 * @param routes - Array of route configurations
 * @returns Routes with guard applied
 */
export function applyUnsavedChangesGuard(routes: Routes): Routes {
  return routes.map(route => {
    const clonedRoute = { ...route };

    if (!clonedRoute.redirectTo &&
        clonedRoute.path !== '' &&
        (clonedRoute.component || clonedRoute.loadComponent)) {

      if (!clonedRoute.canDeactivate) {
        clonedRoute.canDeactivate = [UnsavedChangesGuard];
      } else if (!clonedRoute.canDeactivate.includes(UnsavedChangesGuard)) {
        clonedRoute.canDeactivate = [...clonedRoute.canDeactivate, UnsavedChangesGuard];
      }
    }

    if (clonedRoute.children) {
      clonedRoute.children = applyUnsavedChangesGuard(clonedRoute.children);
    }

    return clonedRoute;
  });
}
