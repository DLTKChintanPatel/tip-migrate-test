// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AllocationStatus} from './allocationStatus.component';

  name: "app.codemaintenance.allocationstatus",
  url: "/allocationstatus",
  component: AllocationStatus;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'allocationstatus',
//   loadComponent: () => import('./allocationstatus.component').then(m => m.AllocationStatus),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/allocationstatus']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('allocationStatus')]);