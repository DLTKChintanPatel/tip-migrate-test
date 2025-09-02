// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RskProcessReportTypeGeneral} from './rskProcessReportTypeGeneral.component';

  name: "app.rskprocessreporttype.rskprocessreporttypegeneral",
  url: "/rskprocessreporttypegeneral",
  component: RskProcessReportTypeGeneral
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rskprocessreporttypegeneral',
//   loadComponent: () => import('./rskprocessreporttypegeneral.component').then(m => m.RskProcessReportTypeGeneral),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rskprocessreporttypegeneral']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskProcessReportTypeGeneral')]);