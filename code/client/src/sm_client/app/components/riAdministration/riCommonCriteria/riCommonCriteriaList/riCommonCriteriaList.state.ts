// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiCommonCriteriaList } from "./riCommonCriteriaList.component";

    name: "app.ricommoncriteria.ricommoncriterialist",
    url: "/ricommoncriterialist",
    component: RiCommonCriteriaList,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ricommoncriterialist',
//   loadComponent: () => import('./ricommoncriterialist.component').then(m => m.RiCommonCriteriaList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ricommoncriterialist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riCommonCriteriaList')]);