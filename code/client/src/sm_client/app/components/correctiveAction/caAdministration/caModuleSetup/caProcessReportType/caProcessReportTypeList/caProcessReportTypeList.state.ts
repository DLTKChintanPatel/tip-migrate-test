// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaProcessReportTypeList} from './caProcessReportTypeList.component';

  name: "app.caprocessreporttype.caprocessreporttypelist",
  url: "/caprocessreporttypelist",
  component: CaProcessReportTypeList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'caprocessreporttypelist',
//   loadComponent: () => import('./caprocessreporttypelist.component').then(m => m.CaProcessReportTypeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/caprocessreporttypelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caProcessReportTypeList')]);