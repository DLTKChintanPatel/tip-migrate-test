// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { PartGroupToCommonCriteria } from "./partGroupToCommonCriteria.component";

  name: "app.partgrouptocommonrelation.partgrouptocommoncriteria",
  url: "/partgrouptocommoncriteria",
  component: PartGroupToCommonCriteria
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'partgrouptocommoncriteria',
//   loadComponent: () => import('./partgrouptocommoncrit.component').then(m => m.PartGroupToCommonCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/partgrouptocommoncriteria']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('partGroupToCommonCrit')]);