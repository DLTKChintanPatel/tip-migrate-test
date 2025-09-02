// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SnParamsTraceableConfigDetails } from './snParamsTraceableConfigDetails.component';

  name: "app.snparams.snparamstraceableconfig.details",
  url: "/snparamstraceableconfig",
  component: SnParamsTraceableConfigDetails,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'snparamstraceableconfig',
//   loadComponent: () => import('./snparamstraceableconfigdetails.component').then(m => m.SnParamsTraceableConfigDetails),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/snparamstraceableconfig']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('snParamsTraceableConfigDetails')]);