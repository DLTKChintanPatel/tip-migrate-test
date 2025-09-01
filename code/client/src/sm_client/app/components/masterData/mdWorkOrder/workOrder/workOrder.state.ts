// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { WorkOrderComponent } from "./workOrder.component";

  name: "app.masterdata.mdworkorder.workorder",
  url: "/workorder",
  component: WorkOrderComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'workorder',
//   loadComponent: () => import('./workorder.component').then(m => m.WorkOrderComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/workorder'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workOrder')])