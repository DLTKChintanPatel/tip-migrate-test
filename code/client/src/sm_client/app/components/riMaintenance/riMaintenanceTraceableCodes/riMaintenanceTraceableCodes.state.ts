// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ReceivingInspectionTraceableCodes } from "./riMaintenanceTraceableCodes.component";

  name: "app.rimaintenance.rimaintenancetraceablecodes",
  url: "/rimaintenancetraceablecodes",
  component: ReceivingInspectionTraceableCodes,
  params:   {
    "focusId": null
}
 
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimaintenancetraceablecodes',
//   loadComponent: () => import('./rimaintenancetraceablecodes.component').then(m => m.ReceivingInspectionTraceableCodes),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimaintenancetraceablecodes'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('RiMaintenanceTraceableCodes')])