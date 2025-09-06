// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// 'use strict';
import { SpecificInstructionComponent } from "src/sm_client/app/components/codeMaintenance/specificInstruction/specificInstruction.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions",
  url: "/mdmanufacturingplanspecificinstructions",
  component: SpecificInstructionComponent,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanspecificinstructions',
//   loadComponent: () => import('./mdmanufacturingplanspecificinstructions.component').then(m => m.SpecificInstructionComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanspecificinstructions'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanSpecificInstructions')])