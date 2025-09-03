// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {NcProcessReportTypeGeneral} from './ncProcessReportTypeGeneral.component';

  name: "app.ncprocessreporttype.ncprocessreporttypegeneral",
  url: "/ncprocessreporttypegeneral",
  component: NcProcessReportTypeGeneral
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncprocessreporttypegeneral',
//   loadComponent: () => import('./ncprocessreporttypegeneral.component').then(m => m.NcProcessReportTypeGeneral),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncprocessreporttypegeneral']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncProcessReportTypeGeneral')]);