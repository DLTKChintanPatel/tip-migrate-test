// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskTypeRelProcessReport } from './rskTypeRelProcessReport.component';

  name: "app.rsktype.rsktyperelations.rsktyperelprocessreport",
  url: "/rsktyperelprocessreport",
  component: RskTypeRelProcessReport,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rsktyperelprocessreport',
//   loadComponent: () => import('./rsktyperelprocessreport.component').then(m => m.RskTypeRelProcessReport),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rsktyperelprocessreport']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('rskTypeRelProcessReport')]);