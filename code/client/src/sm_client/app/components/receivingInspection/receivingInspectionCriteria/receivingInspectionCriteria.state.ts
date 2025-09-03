// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ReceivingInspectionCriteria } from "./receivingInspectionCriteria.component";

export const ReceivingInspectionCriteriaState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.receivinginspection.receivinginspectioncriteria",
    url: "/receivinginspectioncriteria",
    component: ReceivingInspectionCriteria
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'receivinginspectioncriteria',
//   loadComponent: () => import('./receivinginspectioncriteria.component').then(m => m.ReceivingInspectionCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/receivinginspectioncriteria']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ReceivingInspectionCriteria')]);