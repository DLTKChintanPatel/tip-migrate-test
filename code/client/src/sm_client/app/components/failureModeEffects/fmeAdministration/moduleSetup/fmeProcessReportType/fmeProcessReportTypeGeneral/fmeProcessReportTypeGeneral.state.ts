// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {FmeProcessReportTypeGeneral} from './fmeProcessReportTypeGeneral.component';

  name: "app.fmeprocessreporttype.fmeprocessreporttypegeneral",
  url: "/fmeprocessreporttypegeneral",
  component: FmeProcessReportTypeGeneral
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmeprocessreporttypegeneral',
//   loadComponent: () => import('./fmeprocessreporttypegeneral.component').then(m => m.FmeProcessReportTypeGeneral),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmeprocessreporttypegeneral']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeProcessReportTypeGeneral')]);