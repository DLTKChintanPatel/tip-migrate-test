// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SerialNumAssignmentsFormView} from './serialNumAssignmentsFormView.component';

  name: "app.serialnumassignments.serialnumassignmentsformview";
  url: "/serialnumassignmentsformview";
  component: SerialNumAssignmentsFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'serialnumassignmentsformview',
//   loadComponent: () => import('./serialnumassignmentsformview.component').then(m => m.SerialNumAssignmentsFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/serialnumassignmentsformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('SerialNumAssignmentsFormView')]);