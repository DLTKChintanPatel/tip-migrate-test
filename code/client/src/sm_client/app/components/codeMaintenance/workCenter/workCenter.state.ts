// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {WorkCenter} from './workCenter.component';

  name: "app.codemaintenance.workcenter",
  url: "/workcenter",
  component: WorkCenter;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'workcenter',
//   loadComponent: () => import('./workcenter.component').then(m => m.WorkCenter),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/workcenter']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workCenter')]);