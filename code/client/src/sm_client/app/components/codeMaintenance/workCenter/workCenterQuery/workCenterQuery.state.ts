// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { WorkCenterQuery } from './workCenterQuery.component';

  name: "app.codemaintenance.workcenter.workcenterquery",
  url: "/workcenterquery",
  component: WorkCenterQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'workcenterquery',
//   loadComponent: () => import('./workcenterquery.component').then(m => m.WorkCenterQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/workcenterquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workCenterQuery')]);