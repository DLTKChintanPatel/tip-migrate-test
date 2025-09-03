// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {FmeProcessReportTypeList} from './fmeProcessReportTypeList.component';

  name: "app.fmeprocessreporttype.fmeprocessreporttypelist",
  url: "/fmeprocessreporttypelist",
  component: FmeProcessReportTypeList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmeprocessreporttypelist',
//   loadComponent: () => import('./fmeprocessreporttypelist.component').then(m => m.FmeProcessReportTypeList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmeprocessreporttypelist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeProcessReportTypeList')]);