// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { WorkOrderApprovalComponent } from '../../workOrderApproval/workOrderApproval.component';

  name: "app.workinstruction.workordersteprelation.workorderworkorderapproval",
  url: "/workorderstepworkorderapproval",
  component: WorkOrderApprovalComponent,
  abstract: true,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workorderstepworkorderapproval',
//   loadComponent: () => import('./workorderstepworkorderapproval.component').then(m => m.WorkOrderApprovalComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workorderstepworkorderapproval'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('WorkOrderStepWorkOrderApproval')])