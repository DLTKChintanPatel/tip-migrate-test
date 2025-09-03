// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SnProcessReportType} from './snProcessReportType.component';

  name: "app.snprocreporttype";
  url: "/snprocreporttype";
  component: SnProcessReportType,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'snprocreporttype',
//   loadComponent: () => import('./snprocessreporttype.component').then(m => m.SnProcessReportType),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/snprocreporttype']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('snProcessReportType')]);