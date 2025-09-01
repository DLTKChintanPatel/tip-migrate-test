// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiMaintenanceClauseCodeComponent } from "./riMaintenanceClauseCode.component";

  name: "app.rimaintenance.rimaintenanceclausecode",
  url: "/rimaintenanceclausecode",
  component: RiMaintenanceClauseCodeComponent
 
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimaintenanceclausecode',
//   loadComponent: () => import('./rimaintenanceclausecode.component').then(m => m.RiMaintenanceClauseCodeComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimaintenanceclausecode'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('RiMaintenanceClauseCode')])