// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {InternalCustSerialNumRelQuery} from "./internalCustSerialNumRelQuery.component";

export const internalCustSerialNumRelQueryState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.internalcustserialnumrel.internalcustserialnumrelquery",
    url: "/internalcustserialnumrelquery",
    component: InternalCustSerialNumRelQuery,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'internalcustserialnumrelquery',
//   loadComponent: () => import('./internalcustserialnumrelquery.component').then(m => m.InternalCustSerialNumRelQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/internalcustserialnumrelquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('internalCustSerialNumRelQuery')]);