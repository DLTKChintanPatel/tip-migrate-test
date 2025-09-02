// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {InternalCustSerialNumRelList} from "./internalCustSerialNumRelList.component";

export const internalCustSerialNumRelListState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.internalcustserialnumrel.internalcustserialnumrellist",
    url: "/internalcustserialnumrellist",
    component: InternalCustSerialNumRelList,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'internalcustserialnumrellist',
//   loadComponent: () => import('./internalcustserialnumrellist.component').then(m => m.InternalCustSerialNumRelList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/internalcustserialnumrellist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('internalCustSerialNumRelList')]);