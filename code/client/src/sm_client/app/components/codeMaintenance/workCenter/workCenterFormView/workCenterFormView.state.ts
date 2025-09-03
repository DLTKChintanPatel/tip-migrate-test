// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { WorkCenterFormView } from './workCenterFormView.component';

  name: "app.codemaintenance.workcenter.workcenterformview",
  url: "/workcenterformview",
  component: WorkCenterFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'workcenterformview',
//   loadComponent: () => import('./workcenterformview.component').then(m => m.WorkCenterFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/workcenterformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workCenterFormView')]);