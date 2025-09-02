// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {InternalCustSerialNumRel} from "./internalCustSerialNumRel.component";

export const internalCustSerialNumRelState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.internalcustserialnumrel",
    url: "/internalcustserialnumrel",
    component: InternalCustSerialNumRel,
    abstract: true,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'internalcustserialnumrel',
//   loadComponent: () => import('./internalcustserialnumrel.component').then(m => m.InternalCustSerialNumRel),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/internalcustserialnumrel']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('internalCustSerialNumRel')]);