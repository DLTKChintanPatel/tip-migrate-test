// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {OperationToCommonRelation} from "./operationToCommonRelation.component";

export const operationToCommonRelationState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.operationtocommonrelation",
    url: "/operationtocommonrelation",
    component: OperationToCommonRelation,
    abstract: true
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'operationtocommonrelation',
//   loadComponent: () => import('./operationtocommonrelation.component').then(m => m.OperationToCommonRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/operationtocommonrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('operationToCommonRelation')]);