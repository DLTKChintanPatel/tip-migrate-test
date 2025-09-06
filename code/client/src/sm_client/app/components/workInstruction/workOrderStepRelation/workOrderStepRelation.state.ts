// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
'use strict';

import { WorkOrderStepRelationComponent } from "./workOrderStepRelation.component";

  name: "app.workinstruction.workordersteprelation",
  url: "/workordersteprelation",
  component: WorkOrderStepRelationComponent,
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workordersteprelation',
//   loadComponent: () => import('./workordersteprelation.component').then(m => m.WorkOrderStepRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workordersteprelation'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('WorkOrderStepRelation')])