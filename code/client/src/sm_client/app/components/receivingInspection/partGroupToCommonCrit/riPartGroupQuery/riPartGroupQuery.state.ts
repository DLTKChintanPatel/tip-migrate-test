// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPartGroupQuery} from './riPartGroupQuery.component';

export const riPartGroupQueryState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.ripartgrouptocommonrelation.ripartgroupquery",
    url: "/ripartgroupquery",
    component: RiPartGroupQuery
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ripartgroupquery',
//   loadComponent: () => import('./ripartgroupquery.component').then(m => m.RiPartGroupQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ripartgroupquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPartGroupQuery')]);