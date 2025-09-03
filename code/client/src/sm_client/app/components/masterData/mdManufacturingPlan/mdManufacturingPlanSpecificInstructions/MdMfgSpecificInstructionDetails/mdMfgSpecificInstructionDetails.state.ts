// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// 'use strict';
import { SpecificInstructionDetailsComponent } from "src/sm_client/app/components/codeMaintenance/specificInstruction/specificInstructionDetails/specificInstructionDetails.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails";
  url: "/mfgspecificinstructiondetails";
  component: SpecificInstructionDetailsComponent,
  "params":   {
    "invokeCreateNew": false,
    "initialValues":   null
}
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mfgspecificinstructiondetails',
//   loadComponent: () => import('./mdmanufacturingplanspecificinstructionsdetails.component').then(m => m.SpecificInstructionDetailsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mfgspecificinstructiondetails'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanSpecificInstructionsDetails')])