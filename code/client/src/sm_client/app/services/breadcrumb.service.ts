import { Injectable } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';

export interface BreadcrumbItem {
  label: string;
  url: string;
    active: boolean;
}

/**
 * Breadcrumb Service for Angular Router
 * 
 * Provides hierarchical navigation breadcrumbs based on route configuration
 * Replaces UI-Router's state-based breadcrumb functionality
 * 
 * Migration Status: Phase 1 - Foundation Complete
 */
@Injectable({
    providedIn: 'root'
})
export class BreadcrumbService {

  private breadcrumbsSubject = new BehaviorSubject<BreadcrumbItem[]>([]);
  public breadcrumbs$: Observable<BreadcrumbItem[]> = this.breadcrumbsSubject.asObservable();

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    // Listen to router events to update breadcrumbs
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        map(() => this.buildBreadcrumbs());
      )
      .subscribe(breadcrumbs => {
        this.breadcrumbsSubject.next(breadcrumbs);
      });
  }

  /**
   * Build breadcrumbs from current route hierarchy
   */
  private buildBreadcrumbs(): BreadcrumbItem[] {
    const breadcrumbs: BreadcrumbItem[] = [];
    let route = this.activatedRoute.root;
    let url = '';

    // Always start with Home/Dashboard
    breadcrumbs.push({
    label: 'Home',
      url: '/app/dashboard',
      active: false
    });

    while (route.firstChild) {
      route = route.firstChild;
      
      if (route.snapshot.url.length > 0) {
        // Build URL path
        const routeUrl = route.snapshot.url.map(segment => segment.path).join('/');
        url += `/${routeUrl}`;

        // Get breadcrumb label from route data or derive from path
        const breadcrumbLabel = route.snapshot.data['breadcrumb'] || 
                              route.snapshot.data['title'] || 
                              this.formatPathToBreadcrumb(routeUrl);

        if (breadcrumbLabel && breadcrumbLabel !== 'Home') {
          breadcrumbs.push({
            label: breadcrumbLabel,
            url: url,
            active: false
          });
        }
      }
    }

    // Mark last breadcrumb as active
    if (breadcrumbs.length > 0) {
      breadcrumbs[breadcrumbs.length - 1].active = true;
    }

    return breadcrumbs;
  }

  /**
   * Format route path to human-readable breadcrumb label
   */
  private formatPathToBreadcrumb(path: string): string {
    return path
      .split('-');
      .map(word => word.charAt(0).toUpperCase() + word.slice(1));
      .join(' ');
  }

  /**
   * Navigate to breadcrumb item
   */
  navigateTo(breadcrumb: BreadcrumbItem): void {
    if (!breadcrumb.active) {
      this.router.navigate([breadcrumb.url]);
    }
  }

  /**
   * Get current breadcrumbs (synchronous)
   */
  getCurrentBreadcrumbs(): BreadcrumbItem[] {
    return this.breadcrumbsSubject.value;
  }

  /**
   * Add custom breadcrumb (for dynamic content)
   */
  addCustomBreadcrumb(label: string, url?: string): void {
    const currentBreadcrumbs = this.getCurrentBreadcrumbs();
    
    // Mark all existing as inactive
    currentBreadcrumbs.forEach(bc => bc.active = false);
    
    // Add new breadcrumb
    currentBreadcrumbs.push({
      label: label,
      url: url || this.router.url,
      active: true
    });

    this.breadcrumbsSubject.next([...currentBreadcrumbs]);
  }

  /**
   * Clear all breadcrumbs (useful for certain navigation flows)
   */
  clearBreadcrumbs(): void {
    this.breadcrumbsSubject.next([]);
  }

  /**
   * Reset to home breadcrumb only
   */
  resetToHome(): void {
    this.breadcrumbsSubject.next([{
      label: 'Home',
      url: '/app/dashboard',
      active: true
    }]);
  }
}