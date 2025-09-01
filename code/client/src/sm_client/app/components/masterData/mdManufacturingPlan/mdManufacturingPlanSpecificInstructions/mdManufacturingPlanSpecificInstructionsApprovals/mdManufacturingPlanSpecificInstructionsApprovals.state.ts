// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SpecificInstructionApprovalsComponent } from "src/sm_client/app/components/codeMaintenance/specificInstruction/specificInstructionApprovals/specificInstructionApprovals.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionapprovals",
  url: "/mdmanufacturingplanspecificsnstructionapprovals",
  component: SpecificInstructionApprovalsComponent,
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanspecificsnstructionapprovals',
//   loadComponent: () => import('./mdmanufacturingplanspecificinstructionsapprovals.component').then(m => m.SpecificInstructionApprovalsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanspecificsnstructionapprovals'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanSpecificInstructionsApprovals')])