// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpGlobalParamsDefault } from "./ipGlobalParamsDefault.component";

    name: "app.ipglobalparams.ipglobalparamsdefault",
    url: "/ipglobalparamsdefault",
    component: IpGlobalParamsDefault,
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipglobalparamsdefault',
//   loadComponent: () => import('./ipglobalparamsdefault.component').then(m => m.IpGlobalParamsDefault),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipglobalparamsdefault']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipGlobalParamsDefault')]);