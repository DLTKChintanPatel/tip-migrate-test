// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SerialNumAssignmentsQuery} from './serialNumAssignmentsQuery.component';

  name: "app.serialnumassignments.serialnumassignmentsquery",
  url: "/serialnumassignmentsquery",
  component: SerialNumAssignmentsQuery,
  params:   {
    "accessType": null,
  },
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'serialnumassignmentsquery',
//   loadComponent: () => import('./serialnumassignmentsquery.component').then(m => m.SerialNumAssignmentsQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/serialnumassignmentsquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('SerialNumAssignmentsQuery')]);