// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {MassDocReassignment} from './massDocReassignment.component';

  name: "app.massdocreassignment",
  url: "/massdocreassignment",
  component: MassDocReassignment,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'massdocreassignment',
//   loadComponent: () => import('./massdocreassignment.component').then(m => m.MassDocReassignment),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/massdocreassignment']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('massDocReassignment')]);