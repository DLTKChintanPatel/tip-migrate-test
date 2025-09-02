// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { IpGlobalParamsCriteria } from "./ipGlobalParamsCriteria.component";

    name: "app.ipglobalparams.ipglobalparamscriteria",
    url: "/ipglobalparamscriteria",
    component: IpGlobalParamsCriteria,
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ipglobalparamscriteria',
//   loadComponent: () => import('./ipglobalparamscriteria.component').then(m => m.IpGlobalParamsCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ipglobalparamscriteria']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ipGlobalParamsCriteria')]);