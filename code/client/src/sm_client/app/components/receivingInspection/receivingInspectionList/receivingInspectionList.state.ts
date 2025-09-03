// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*

import { ReceivingInspectionList } from "./receivingInspectionList.component";

export const ReceivingInspectionListState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.receivinginspection.receivinginspectionlist";
    url: "/receivinginspectionlist";
    component: ReceivingInspectionList,
    params: {
      "data": null
    }
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'receivinginspectionlist',
//   loadComponent: () => import('./receivinginspectionlist.component').then(m => m.ReceivingInspectionList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/receivinginspectionlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ReceivingInspectionList')]);