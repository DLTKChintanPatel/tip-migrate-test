// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpGlobalParamsComments } from "./ipGlobalParamsComments.component";

    name: "app.ipglobalparams.ipglobalparamscomments",
    url: "/ipglobalparamscomments",
    component: IpGlobalParamsComments,
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipglobalparamscomments',
//   loadComponent: () => import('./ipglobalparamscomments.component').then(m => m.IpGlobalParamsComments),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipglobalparamscomments']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipGlobalParamsComments')]);