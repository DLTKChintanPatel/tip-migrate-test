// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {OperationToCommonCrit} from "./operationToCommonCrit.component";

export const OperationToCommonCritState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.operationtocommonrelation.operationtocommoncriteria";
    url: "/operationtocommoncriteria";
    component: OperationToCommonCrit
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'operationtocommoncriteria',
//   loadComponent: () => import('./operationtocommoncrit.component').then(m => m.OperationToCommonCrit),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/operationtocommoncriteria']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('OperationToCommonCrit')]);