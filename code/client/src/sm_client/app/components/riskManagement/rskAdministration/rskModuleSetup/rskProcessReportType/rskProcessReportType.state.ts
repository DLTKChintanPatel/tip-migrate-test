// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RskProcessReportType} from './rskProcessReportType.component';

  name: "app.rskprocessreporttype",
  url: "/rskprocessreporttype",
  component: RskProcessReportType;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rskprocessreporttype',
//   loadComponent: () => import('./rskprocessreporttype.component').then(m => m.RskProcessReportType),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rskprocessreporttype']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskProcessReportType')]);