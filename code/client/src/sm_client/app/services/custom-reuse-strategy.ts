import { RouteReuseStrategy, ActivatedRouteSnapshot, DetachedRouteHandle } from '@angular/router';
import { Injectable, inject } from '@angular/core';
import { ComponentReloadService } from './component-reload.service';

@Injectable()
export class CustomReuseStrategy implements RouteReuseStrategy {
  private componentReloadService = inject(ComponentReloadService);
  private storedHandles = new Map<string, DetachedRouteHandle>();
  private maxCachedRoutes = 5; // Limit cache size to prevent memory issues

  /**
   * Generate a unique key for storing route handles
   */
  private getRouteKey(route: ActivatedRouteSnapshot): string {
    // Use route path and query params to create unique key
    const path = route.routeConfig?.path || '';
    const queryParams = JSON.stringify(route.queryParams);
    return `${path}_${queryParams}`;
  }

  /**
   * Determine if route should be detached (cached) when navigating away
   */
  shouldDetach(route: ActivatedRouteSnapshot): boolean {
    // Cache routes that have data.reuseRoute = true
    // This allows selective caching of expensive components
    const shouldCache = route.data && route.data['reuseRoute'] === true;

    if (shouldCache) {
      console.log('Caching route:', route.routeConfig?.path);
    }

    return shouldCache;
  }

  /**
   * Store the detached route handle
   */
  store(route: ActivatedRouteSnapshot, handle: DetachedRouteHandle | null): void {
    if (!handle) return;

    const key = this.getRouteKey(route);

    // Implement LRU cache: remove oldest entry if cache is full
    if (this.storedHandles.size >= this.maxCachedRoutes) {
      const firstKey = this.storedHandles.keys().next().value;
      this.storedHandles.delete(firstKey);
      console.log('Cache full, removed oldest route:', firstKey);
    }

    this.storedHandles.set(key, handle);
    console.log('Stored route handle:', key, `(${this.storedHandles.size}/${this.maxCachedRoutes})`);
  }

  /**
   * Determine if cached route should be attached
   */
  shouldAttach(route: ActivatedRouteSnapshot): boolean {
    const key = this.getRouteKey(route);
    const shouldAttach = this.storedHandles.has(key);

    if (shouldAttach) {
      console.log('Reusing cached route:', key);
    }

    return shouldAttach;
  }

  /**
   * Retrieve the cached route handle
   */
  retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    const key = this.getRouteKey(route);
    return this.storedHandles.get(key) || null;
  }

  /**
   * Determine if route should be reused when navigating
   */
  shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    console.log('CustomReuseStrategy.shouldReuseRoute called:', {
      futureRoute: future.routeConfig?.path,
      currentRoute: curr.routeConfig?.path
    });

    // Check for component-specific reload using service
    const futureRoutePath = future?.routeConfig?.path;
    if (futureRoutePath && this.componentReloadService.hasReloadTarget(futureRoutePath)) {
      this.componentReloadService.removeReloadTarget(futureRoutePath);

      // Clear cached version if forcing reload
      const key = this.getRouteKey(future);
      if (this.storedHandles.has(key)) {
        this.storedHandles.delete(key);
        console.log('Cleared cached route for forced reload:', key);
      }

      return false; // Force reload only for this specific component
    }

    return future.routeConfig === curr.routeConfig;
  }

  /**
   * Clear all cached routes (useful for memory management or logout)
   */
  clearCache(): void {
    this.storedHandles.clear();
    console.log('Route cache cleared');
  }

  /**
   * Get number of cached routes
   */
  getCacheSize(): number {
    return this.storedHandles.size;
  }
}