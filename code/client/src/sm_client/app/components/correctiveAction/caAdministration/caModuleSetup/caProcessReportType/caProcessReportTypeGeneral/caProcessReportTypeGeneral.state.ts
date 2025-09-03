// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaProcessReportTypeGeneral} from './caProcessReportTypeGeneral.component';

  name: "app.caprocessreporttype.caprocessreporttypegeneral";
  url: "/caprocessreporttypegeneral";
  component: CaProcessReportTypeGeneral
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'caprocessreporttypegeneral',
//   loadComponent: () => import('./caprocessreporttypegeneral.component').then(m => m.CaProcessReportTypeGeneral),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/caprocessreporttypegeneral']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caProcessReportTypeGeneral')]);