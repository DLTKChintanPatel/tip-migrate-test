// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SnParamsOperationRoutes } from "./snParamsOperationRoutes.component";

    name: "app.snparams.snparamsoperationroutes",
    url: "/snparamsoperationroutes",
    component: SnParamsOperationRoutes,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'snparamsoperationroutes',
//   loadComponent: () => import('./snparamsoperationroutes.component').then(m => m.SnParamsOperationRoutes),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/snparamsoperationroutes']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('snParamsOperationRoutes')]);