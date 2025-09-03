// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ViewAllocations} from './viewAllocations.component';

  name: "app.viewallocations";
  url: "/viewallocations";
  component: ViewAllocations,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'viewallocations',
//   loadComponent: () => import('./viewallocations.component').then(m => m.ViewAllocations),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/viewallocations']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('viewAllocations')]);