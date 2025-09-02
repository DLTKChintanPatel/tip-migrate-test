// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*

import { NonTraceableResult } from "./nonTraceableResult.component";

export const NonTraceableResultState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.receivinginspection.nontraceableresult",
    url: "/nontraceableresult",
    component: NonTraceableResult,
    params: {
        "ncsn": null,
        "ncNumber": null,
        "ncStatus": null,
        "isHistoryModalOpen": false,
        reload: false,
    }
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'nontraceableresult',
//   loadComponent: () => import('./nontraceableresult.component').then(m => m.NonTraceableResult),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/nontraceableresult']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('NonTraceableResult')]);