// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiCommonCriteriaReview } from "./riCommonCriteriaReview.component";

    name: "app.ricommoncriteria.ricommoncriteriareview",
    url: "/ricommoncriteriareview",
    component: RiCommonCriteriaReview,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ricommoncriteriareview',
//   loadComponent: () => import('./ricommoncriteriareview.component').then(m => m.RiCommonCriteriaReview),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ricommoncriteriareview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riCommonCriteriaReview')]);