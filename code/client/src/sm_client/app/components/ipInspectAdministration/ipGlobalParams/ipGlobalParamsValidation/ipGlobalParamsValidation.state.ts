// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpGlobalParamsValidation } from "./ipGlobalParamsValidation.component";

    name: "app.ipglobalparams.ipglobalparamsvalidation",
    url: "/ipglobalparamsvalidation",
    component: IpGlobalParamsValidation,
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipglobalparamsvalidation',
//   loadComponent: () => import('./ipglobalparamsvalidation.component').then(m => m.IpGlobalParamsValidation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipglobalparamsvalidation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipGlobalParamsValidation')]);