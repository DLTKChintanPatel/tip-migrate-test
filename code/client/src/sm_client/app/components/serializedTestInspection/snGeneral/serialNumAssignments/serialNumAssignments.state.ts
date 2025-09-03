// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SerialNumAssignments} from './serialNumAssignments.component';

  name: "app.serialnumassignments",
  url: "/serialnumassignments",
  component: SerialNumAssignments,
  abstract: true
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'serialnumassignments',
//   loadComponent: () => import('./serialnumassignments.component').then(m => m.SerialNumAssignments),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/serialnumassignments']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('SerialNumAssignments')]);