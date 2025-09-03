// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPartGroupToCommonCrit} from "./riPartGroupToCommonCrit.component";

export const RiPartGroupToCommonCritState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ripartgrouptocommonrelation.ripartgrouptocommoncrit";
    url: "/ripartgrouptocommoncrit";
    component: RiPartGroupToCommonCrit
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ripartgrouptocommoncrit',
//   loadComponent: () => import('./ripartgrouptocommoncrit.component').then(m => m.RiPartGroupToCommonCrit),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ripartgrouptocommoncrit']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('RiPartGroupToCommonCrit')]);