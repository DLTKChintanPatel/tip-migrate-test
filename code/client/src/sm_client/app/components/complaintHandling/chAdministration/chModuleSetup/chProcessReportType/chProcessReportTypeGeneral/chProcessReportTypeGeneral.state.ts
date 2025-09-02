// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ChProcessReportTypeGeneral} from './chProcessReportTypeGeneral.component';

  name: "app.chprocessreporttype.chprocessreporttypegeneral",
  url: "/chprocessreporttypegeneral",
  component: ChProcessReportTypeGeneral
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chprocessreporttypegeneral',
//   loadComponent: () => import('./chprocessreporttypegeneral.component').then(m => m.ChProcessReportTypeGeneral),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chprocessreporttypegeneral']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chProcessReportTypeGeneral')]);