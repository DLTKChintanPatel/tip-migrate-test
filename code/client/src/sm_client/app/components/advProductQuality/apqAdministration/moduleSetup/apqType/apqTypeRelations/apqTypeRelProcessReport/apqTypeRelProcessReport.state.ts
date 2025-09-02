// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ApqTypeRelProcessReport } from './apqTypeRelProcessReport.component';

  name: "app.apqtype.apqtyperelations.apqtyperelprocessreport",
  url: "/apqtyperelprocessreport",
  component: ApqTypeRelProcessReport,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqtyperelprocessreport',
//   loadComponent: () => import('./apqtyperelprocessreport.component').then(m => m.ApqTypeRelProcessReport),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqtyperelprocessreport']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqTypeRelProcessReport')]);