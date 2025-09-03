// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ViewAllocationsList} from './viewAllocationsList.component';

  name: "app.viewallocations.viewallocationslist";
  url: "/viewallocationslist";
  component: ViewAllocationsList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'viewallocationslist',
//   loadComponent: () => import('./viewallocationslist.component').then(m => m.ViewAllocationsList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/viewallocationslist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('viewAllocationsList')]);