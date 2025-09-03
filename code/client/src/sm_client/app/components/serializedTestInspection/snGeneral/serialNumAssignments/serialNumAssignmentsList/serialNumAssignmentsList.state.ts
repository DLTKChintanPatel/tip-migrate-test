// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SerialNumAssignmentsList} from './serialNumAssignmentsList.component';

  name: "app.serialnumassignments.serialnumassignmentslist";
  url: "/serialnumassignmentslist";
  component: SerialNumAssignmentsList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'serialnumassignmentslist',
//   loadComponent: () => import('./serialnumassignmentslist.component').then(m => m.SerialNumAssignmentsList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/serialnumassignmentslist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('SerialNumAssignmentsList')]);