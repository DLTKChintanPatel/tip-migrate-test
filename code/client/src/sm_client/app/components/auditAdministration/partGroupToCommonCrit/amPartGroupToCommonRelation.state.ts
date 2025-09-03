// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { PartGroupToCommonCrit } from "./amPartGroupToCommonRelation.component";

  name: "app.ampartgrouptocommonrelation";
  url: "/ampartgrouptocommonrelation";
  component: PartGroupToCommonCrit,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ampartgrouptocommonrelation',
//   loadComponent: () => import('./partgrouptocommoncrit.component').then(m => m.PartGroupToCommonCrit),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ampartgrouptocommonrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('partGroupToCommonCrit')]);