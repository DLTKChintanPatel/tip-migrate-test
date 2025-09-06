// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiMaintenanceList} from "./riMaintenanceList.component";

export const RiMaintenanceListState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.rimaintenance.rimaintenancelist",
    url: "/rimaintenancelist",
    component: RiMaintenanceList
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimaintenancelist',
//   loadComponent: () => import('./riMaintenanceList.component').then(m => m.RiMaintenanceList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimaintenancelist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('RiMaintenanceList')])