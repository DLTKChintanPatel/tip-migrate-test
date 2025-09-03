// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiMaintenanceDateDetail} from "./riMaintenanceDateDetail.component";

export const RiMaintenanceDateDetailState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.rimaintenance.rimaintenancedatedetail";
    url: "/rimaintenancedatedetail";
    component: RiMaintenanceDateDetail
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimaintenancedatedetail',
//   loadComponent: () => import('./rimaintenancedatedetail.component').then(m => m.RiMaintenanceDateDetail),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimaintenancedatedetail'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('RiMaintenanceDateDetail')])