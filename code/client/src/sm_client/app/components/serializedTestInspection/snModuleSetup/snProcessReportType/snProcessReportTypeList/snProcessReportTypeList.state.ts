// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SnProcessReportTypeList} from './snProcessReportTypeList.component';

  name: "app.snprocreporttype.snprocreporttypelist",
  url: "/snprocreporttypelist",
  component: SnProcessReportTypeList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'snprocreporttypelist',
//   loadComponent: () => import('./snprocessreporttypelist.component').then(m => m.SnProcessReportTypeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/snprocreporttypelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('snProcessReportTypeList')]);