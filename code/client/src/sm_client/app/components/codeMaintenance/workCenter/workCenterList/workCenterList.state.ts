// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { WorkCenterList } from './workCenterList.component';

  name: "app.codemaintenance.workcenter.workcenterlist",
  url: "/workcenterlist",
  component: WorkCenterList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'workcenterlist',
//   loadComponent: () => import('./workcenterlist.component').then(m => m.WorkCenterList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/workcenterlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workCenterList')]);