// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ApqProcessReportTypeList} from './apqProcessReportTypeList.component';

  name: "app.apqprocessreporttype.apqprocessreporttypelist";
  url: "/apqprocessreporttypelist";
  component: ApqProcessReportTypeList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqprocessreporttypelist',
//   loadComponent: () => import('./apqprocessreporttypelist.component').then(m => m.ApqProcessReportTypeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqprocessreporttypelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqProcessReportTypeList')]);