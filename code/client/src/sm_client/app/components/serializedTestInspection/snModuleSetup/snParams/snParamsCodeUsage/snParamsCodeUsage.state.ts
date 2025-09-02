// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SnParamsCodeUsage } from "./snParamsCodeUsage.component";

    name: "app.snparams.snparamscodeusage",
    url: "/snparamscodeusage",
    component: SnParamsCodeUsage,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'snparamscodeusage',
//   loadComponent: () => import('./snparamscodeusage.component').then(m => m.SnParamsCodeUsage),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/snparamscodeusage']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('snParamsCodeUsage')]);