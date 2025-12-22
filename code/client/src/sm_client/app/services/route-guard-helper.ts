import { Routes } from '@angular/router';
import { UnsavedChangesGuard } from './unsaved-changes.guard';

/**
 * Recursively applies UnsavedChangesGuard to all route components
 *
 * Handles static routes, children, and lazy-loaded routes (loadChildren).
 * Skips redirects and preserves existing guards.
 *
 * Usage: export const routes = applyUnsavedChangesGuard(baseRoutes);
 */
export function applyUnsavedChangesGuard(routes: Routes): Routes {
  return routes.map(route => {
    const clonedRoute = { ...route };

    const hasComponent = clonedRoute.component || clonedRoute.loadComponent;

    if (!clonedRoute.redirectTo && hasComponent) {
      const guards = clonedRoute.canDeactivate ?? [];
      if (!guards.includes(UnsavedChangesGuard)) {
        clonedRoute.canDeactivate = [...guards, UnsavedChangesGuard];
      }
    }

    if (clonedRoute.children) {
      clonedRoute.children = applyUnsavedChangesGuard(clonedRoute.children);
    }

    if (clonedRoute.loadChildren) {
      const originalLoadChildren = clonedRoute.loadChildren;
      clonedRoute.loadChildren = () => {
        const result = originalLoadChildren();

        if (result instanceof Promise) {
          return result.then(loadedRoutes =>
            Array.isArray(loadedRoutes) ? applyUnsavedChangesGuard(loadedRoutes) : loadedRoutes
          );
        }

        return Array.isArray(result) ? applyUnsavedChangesGuard(result) : result;
      };
    }

    return clonedRoute;
  });
}
