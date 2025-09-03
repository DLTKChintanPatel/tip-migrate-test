import { inject } from '@angular/core';
import { ResolveFn, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { AngularDataService } from '../common/dataservice/angularDataService.service';

/**
 * Angular 20 Functional Resolvers for Pre-loading Data
 * 
 * These resolvers demonstrate Angular 20 best practices for data pre-loading
 * Replaces class-based resolvers with functional approach
 */

/**
 * Resolve NC (Nonconformance) data based on route parameter
 */
export const ncDataResolver: ResolveFn<any> = (
    route: ActivatedRouteSnapshot;
  state: RouterStateSnapshot
): Observable<any> => {
  const dataService = inject(AngularDataService);
  const ncNumber = route.paramMap.get('ncNumber');
  
  if (ncNumber) {
    // Pre-load NC data when ncNumber is available
    return dataService.post('nonconformance/get', { ncNumber });
  }
  
  // Return empty observable if no ncNumber
  return new Observable(observer => {
    observer.next(null);
    observer.complete();
  });
};

/**
 * Resolve CA (Corrective Action) data based on route parameter
 */
export const caDataResolver: ResolveFn<any> = (
    route: ActivatedRouteSnapshot;
  state: RouterStateSnapshot
): Observable<any> => {
  const dataService = inject(AngularDataService);
  const caNumber = route.paramMap.get('caNumber');
  
  if (caNumber) {
    // Pre-load CA data when caNumber is available
    return dataService.post('correctiveAction/get', { caNumber });
  }
  
  // Return empty observable if no caNumber
  return new Observable(observer => {
    observer.next(null);
    observer.complete();
  });
};

/**
 * Resolve user permissions for module access
 */
export const modulePermissionsResolver: ResolveFn<any> = (
    route: ActivatedRouteSnapshot;
  state: RouterStateSnapshot
): Observable<any> => {
  const dataService = inject(AngularDataService);
  
  // Extract module name from route data or path
  const moduleName = route.data['module'] || route.url[0]?.path;
  
  if (moduleName) {
    return dataService.post('user/modulePermissions', { moduleName });
  }
  
  return new Observable(observer => {
    observer.next([]);
    observer.complete();
  });
};