// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// 'use strict';
import { SpecificInstructionQueryComponent } from "src/sm_client/app/components/codeMaintenance/specificInstruction/specificInstructionQuery/specificInstructionQuery.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionquery",
  url: "/mfgspecificinstructionquery",
  component: SpecificInstructionQueryComponent,
  params: {
    operationCode : null,   //Used on create of new NC
},
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mfgspecificinstructionquery',
//   loadComponent: () => import('./mdmanufacturingplanspecificinstructionquery.component').then(m => m.SpecificInstructionQueryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mfgspecificinstructionquery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanSpecificInstructionQuery')])