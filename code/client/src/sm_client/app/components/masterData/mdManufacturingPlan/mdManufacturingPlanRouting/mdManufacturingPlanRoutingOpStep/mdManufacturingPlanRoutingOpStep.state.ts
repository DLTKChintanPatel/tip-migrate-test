// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { MdManufacturingPlanRoutingOpStepComponent } from "./mdManufacturingPlanRoutingOpStep.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingopstep",
  url: "/mdmanufacturingplanroutingopstep",
  component: MdManufacturingPlanRoutingOpStepComponent
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanroutingopstep',
//   loadComponent: () => import('./mdmanufacturingplanroutingopstep.component').then(m => m.MdManufacturingPlanRoutingOpStepComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanroutingopstep'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanRoutingOpStep')])