// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
'use strict';
import { WorkOrderApprovalComponent } from "./workOrderApproval.component";

  name: "app.workinstruction.workorderapproval",
  url: "/workorderapproval",
  component: WorkOrderApprovalComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workorderapproval',
//   loadComponent: () => import('./workorderapproval.component').then(m => m.WorkOrderApprovalComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workorderapproval'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('WorkOrderApproval')])