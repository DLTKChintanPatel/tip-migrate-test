// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*

import { ReceivingInspectionIdentification } from "./receivingInspectionIdentification.component";

export const ReceivingInspectionIdentificationState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.receivinginspection.receivinginspectionidentification",
    url: "/receivinginspectionidentification",
    component: ReceivingInspectionIdentification,
    params: {
        "risn": null,
        "stateToReturn": null,
        "sessionSn": null,
    }
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'receivinginspectionidentification',
//   loadComponent: () => import('./receivinginspectionidentification.component').then(m => m.ReceivingInspectionIdentification),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/receivinginspectionidentification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ReceivingInspectionIdentification')]);