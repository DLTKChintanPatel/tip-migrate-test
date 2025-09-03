// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// 'use strict';

import { MdManufacturingPlanRoutingComponent } from "./mdManufacturingPlanRouting.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting";
  url: "/mdmanufacturingplanrouting";
  component: MdManufacturingPlanRoutingComponent
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanrouting',
//   loadComponent: () => import('./mdmanufacturingplanrouting.component').then(m => m.MdManufacturingPlanRoutingComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanrouting'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanRouting')])