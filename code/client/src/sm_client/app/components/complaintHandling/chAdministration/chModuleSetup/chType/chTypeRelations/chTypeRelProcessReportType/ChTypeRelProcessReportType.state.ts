// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChTypeRelProcessReportTypeComponent } from './ChTypeRelProcessReportType.component';

  name: "app.chtype.chtyperelations.chtyperelprocessreporttype",
  url: "/chtyperelprocessreporttype",
  component: ChTypeRelProcessReportTypeComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chtyperelprocessreporttype',
//   loadComponent: () => import('./chtyperelprocessreporttype.component').then(m => m.ChTypeRelProcessReportTypeComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chtyperelprocessreporttype']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chTypeRelProcessReportType')]);