// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaTypeUiConfig } from "./caTypeUiConfig.component";

  name: "app.catype.catypeuiconfig",
  url: "/catypeuiconfig",
  component: CaTypeUiConfig,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'catypeuiconfig',
//   loadComponent: () => import('./catypeuiconfig.component').then(m => m.CaTypeUiConfig),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/catypeuiconfig']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeUiConfig')]);