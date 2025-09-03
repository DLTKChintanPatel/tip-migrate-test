// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { MdManufacturingPlanRoutingApprovalsComponent } from "./mdManufacturingPlanRoutingApprovals.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanrouting.mdmanufacturingplanroutingapprovals";
  url: "/mdmanufacturingplanroutingapprovals";
  component: MdManufacturingPlanRoutingApprovalsComponent
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanroutingapprovals',
//   loadComponent: () => import('./mdmanufacturingplanroutingapprovals.component').then(m => m.MdManufacturingPlanRoutingApprovalsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanroutingapprovals'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanRoutingApprovals')])