// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// 'use strict';
import { SpecificInstructionListComponent } from "src/sm_client/app/components/codeMaintenance/specificInstruction/specificInstructionList/specificInstructionList.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist",
  url: "/mfgspecificinstructionlist",
  component: SpecificInstructionListComponent,
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mfgspecificinstructionlist',
//   loadComponent: () => import('./mdmanufacturingplanspecificinstructionlist.component').then(m => m.SpecificInstructionListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mfgspecificinstructionlist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanSpecificInstructionList')])