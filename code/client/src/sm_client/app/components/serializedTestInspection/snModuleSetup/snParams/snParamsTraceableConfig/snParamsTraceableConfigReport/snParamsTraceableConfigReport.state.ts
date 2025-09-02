// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SnParamsTraceableConfigReport } from "./snParamsTraceableConfigReport.component";

  name: "app.snparams.snparamstraceableconfig.report",
  url: "/snparamstraceableconfigreport",
  component: SnParamsTraceableConfigReport,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'snparamstraceableconfigreport',
//   loadComponent: () => import('./snparamstraceableconfigreport.component').then(m => m.SnParamsTraceableConfigReport),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/snparamstraceableconfigreport']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('snParamsTraceableConfigReport')]);