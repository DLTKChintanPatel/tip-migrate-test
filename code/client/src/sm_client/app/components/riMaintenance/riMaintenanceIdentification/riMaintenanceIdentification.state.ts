// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiMaintenanceIdentification } from "./riMaintenanceIdentification.component";

  name: "app.rimaintenance.rimaintenanceidentification",
  url: "/rimaintenanceidentification",
  component: RiMaintenanceIdentification,
  params: {
    "createNewRecord":  false,
    "createInspOrigin": null,
    "focusId":          null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimaintenanceidentification',
//   loadComponent: () => import('./riMaintenanceIdentification.component').then(m => m.RiMaintenanceIdentification),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimaintenanceidentification'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('RiMaintenanceIdentification')])