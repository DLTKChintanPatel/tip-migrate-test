// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SerialNumAssignmentsTransactions} from './serialNumAssignmentsTransactions.component';

  name: "app.serialnumassignments.serialnumassignmentstransactions";
  url: "/serialnumassignmentstransactions";
  component: SerialNumAssignmentsTransactions
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'serialnumassignmentstransactions',
//   loadComponent: () => import('./serialnumassignmentstransactions.component').then(m => m.SerialNumAssignmentsTransactions),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/serialnumassignmentstransactions']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('SerialNumAssignmentsTransactions')]);