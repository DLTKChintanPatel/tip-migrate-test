// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
'use strict';
import { WorkInstructionStepRelationComponent } from "./workInstructionStepRelation.component";

  name: "app.workinstruction.workinstructionsteprelation",
  url: "/workinstructionsteprelation",
  component: WorkInstructionStepRelationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workinstructionsteprelation',
//   loadComponent: () => import('./workinstructionsteprelation.component').then(m => m.WorkInstructionStepRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workinstructionsteprelation'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('WorkInstructionStepRelation')])