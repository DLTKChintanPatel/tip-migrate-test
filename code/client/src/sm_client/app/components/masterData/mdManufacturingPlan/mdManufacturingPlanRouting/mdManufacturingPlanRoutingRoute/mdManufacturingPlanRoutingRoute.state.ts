// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { MdManufacturingPlanRoutingRouteComponent } from "./mdManufacturingPlanRoutingRoute.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingroute";
  url: "/mdmanufacturingplanroutingroute";
  component: MdManufacturingPlanRoutingRouteComponent
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanroutingroute',
//   loadComponent: () => import('./mdmanufacturingplanroutingroute.component').then(m => m.MdManufacturingPlanRoutingRouteComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanroutingroute'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanRoutingRoute')])