import { RouteReuseStrategy, ActivatedRouteSnapshot, DetachedRouteHandle } from '@angular/router';
import { Injectable, inject } from '@angular/core';
import { ComponentReloadService } from './component-reload.service';

@Injectable()
export class CustomReuseStrategy implements RouteReuseStrategy {
  private componentReloadService = inject(ComponentReloadService);
  
  shouldDetach(route: ActivatedRouteSnapshot): boolean {
    return false;
  }
  
  store(route: ActivatedRouteSnapshot, handle: DetachedRouteHandle): void {
    // Not used since we don't detach routes
  }
  
  shouldAttach(route: ActivatedRouteSnapshot): boolean {
    return false;
  }
  
  retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    return null;
  }
  
   shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
      console.log('CustomReuseStrategy.shouldReuseRoute called:', {
          futureRoute: future.routeConfig?.path,
          currentRoute: curr.routeConfig?.path
      });
      
      // Check for component-specific reload using service
      const futureRoutePath = future?.routeConfig?.path;
      if (futureRoutePath && this.componentReloadService.hasReloadTarget(futureRoutePath)) {
          this.componentReloadService.removeReloadTarget(futureRoutePath);
          return false; // Force reload only for this specific component
      }
      
      return future.routeConfig === curr.routeConfig;
  }
}