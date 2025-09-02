// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { PartGroupToCommonQuery } from "./partGroupToCommonQuery.component";

  name: "app.partgrouptocommonrelation.partgrouptocommonquery",
  url: "/partgrouptocommonquery",
  component: PartGroupToCommonQuery
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'partgrouptocommonquery',
//   loadComponent: () => import('./partgrouptocommoncritquery.component').then(m => m.PartGroupToCommonQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/partgrouptocommonquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('partGroupToCommonCritQuery')]);