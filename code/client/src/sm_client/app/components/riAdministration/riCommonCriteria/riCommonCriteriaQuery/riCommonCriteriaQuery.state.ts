// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiCommonCriteriaQuery } from "./riCommonCriteriaQuery.component";

    name: "app.ricommoncriteria.ricommoncriteriaquery",
    url: "/ricommoncriteriaquery",
    component: RiCommonCriteriaQuery,
    params:   {"accessType": null},
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ricommoncriteriaquery',
//   loadComponent: () => import('./ricommoncriteriaquery.component').then(m => m.RiCommonCriteriaQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ricommoncriteriaquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riCommonCriteriaQuery')]);