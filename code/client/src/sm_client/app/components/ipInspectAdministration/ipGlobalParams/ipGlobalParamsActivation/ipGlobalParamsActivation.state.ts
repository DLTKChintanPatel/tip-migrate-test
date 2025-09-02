// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpGlobalParamsActivation } from "./ipGlobalParamsActivation.component";

    name: "app.ipglobalparams.ipglobalparamsactivation",
    url: "/ipglobalparamsactivation",
    component: IpGlobalParamsActivation,
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipglobalparamsactivation',
//   loadComponent: () => import('./ipglobalparamsactivation.component').then(m => m.IpGlobalParamsActivation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipglobalparamsactivation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipGlobalParamsActivation')]);