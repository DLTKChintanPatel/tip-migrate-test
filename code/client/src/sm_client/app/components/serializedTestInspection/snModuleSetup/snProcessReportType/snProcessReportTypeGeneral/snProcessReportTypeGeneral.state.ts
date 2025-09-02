// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SnProcessReportTypeGeneral} from './snProcessReportTypeGeneral.component';

  name: "app.snprocreporttype.snprocreporttypegeneral",
  url: "/snprocreporttypegeneral",
  component: SnProcessReportTypeGeneral
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'snprocreporttypegeneral',
//   loadComponent: () => import('./snprocessreporttypegeneral.component').then(m => m.SnProcessReportTypeGeneral),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/snprocreporttypegeneral']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('snProcessReportTypeGeneral')]);