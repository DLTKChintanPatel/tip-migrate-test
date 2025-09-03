// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {MassDocReassignmentFormView} from './massDocReassignmentFormView.component';

  name: "app.massdocreassignment.massdocreassignmentformview",
  url: "/massdocreassignmentformview",
  component: MassDocReassignmentFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'massdocreassignmentformview',
//   loadComponent: () => import('./massdocreassignmentformview.component').then(m => m.MassDocReassignmentFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/massdocreassignmentformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('massDocReassignmentFormView')]);