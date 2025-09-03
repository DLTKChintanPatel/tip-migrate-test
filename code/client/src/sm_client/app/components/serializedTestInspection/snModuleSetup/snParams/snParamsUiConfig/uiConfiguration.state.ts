// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { UiConfiguration } from "./uiConfiguration.component";

  name: "app.snparams.snparamsuiconfig",
  url: "/snparamsuiconfig",
  component: UiConfiguration,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'snparamsuiconfig',
//   loadComponent: () => import('./uiconfiguration.component').then(m => m.UiConfiguration),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/snparamsuiconfig']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('UiConfiguration')]);