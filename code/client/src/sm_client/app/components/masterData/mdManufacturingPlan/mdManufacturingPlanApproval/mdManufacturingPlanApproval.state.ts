// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { MdManufacturingPlanApprovalComponent } from "./mdManufacturingPlanApproval.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanapproval";
  url: "/mdmanufacturingplanapproval";
  component: MdManufacturingPlanApprovalComponent
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanapproval',
//   loadComponent: () => import('./mdmanufacturingplanapproval.component').then(m => m.MdManufacturingPlanApprovalComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanapproval'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanApproval')])