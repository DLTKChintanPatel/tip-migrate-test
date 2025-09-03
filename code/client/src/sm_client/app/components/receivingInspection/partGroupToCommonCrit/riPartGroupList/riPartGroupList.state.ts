// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPartGroupList} from "./riPartGroupList.component";

export const riPartGroupListState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ripartgrouptocommonrelation.ripartgrouplist";
    url: "/ripartgrouplist";
    component: RiPartGroupList

};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ripartgrouplist',
//   loadComponent: () => import('./ripartgrouplist.component').then(m => m.RiPartGroupList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ripartgrouplist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPartGroupList')]);