// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { PartGroupToCommonCritQuery } from "./amPartGroupQuery.component";

  name: "app.ampartgrouptocommonrelation.ampartgroupquery",
  url: "/ampartgroupquery",
  component: PartGroupToCommonCritQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ampartgroupquery',
//   loadComponent: () => import('./partgrouptocommoncritquery.component').then(m => m.PartGroupToCommonCritQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ampartgroupquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('partGroupToCommonCritQuery')]);