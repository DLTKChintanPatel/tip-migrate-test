// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {NcProcessReportType} from './ncProcessReportType.component';

  name: "app.ncprocessreporttype",
  url: "/ncprocessreporttype",
  component: NcProcessReportType;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncprocessreporttype',
//   loadComponent: () => import('./ncprocessreporttype.component').then(m => m.NcProcessReportType),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncprocessreporttype']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncProcessReportType')]);