// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
'use strict';
import { WorkInstructionController } from "./workInstruction.component";

  name: "app.workinstruction",
  url: "/workinstruction",
  component: WorkInstructionController,
  abstract: true,
  params: {
    accessType: null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workinstruction',
//   loadComponent: () => import('./workinstruction.component').then(m => m.WorkInstructionController),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workinstruction'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workInstruction')])