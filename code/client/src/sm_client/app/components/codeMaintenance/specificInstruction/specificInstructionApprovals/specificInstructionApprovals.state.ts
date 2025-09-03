// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// // 'use strict';

import { SpecificInstructionApprovalsComponent } from "./specificInstructionApprovals.component";

  name: "app.codemaintenance.specificinstructionapprovals";
  url: "/specificinstructionapprovals";
  component: SpecificInstructionApprovalsComponent
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'specificinstructionapprovals',
//   loadComponent: () => import('./specificinstructionapprovals.component').then(m => m.SpecificInstructionApprovalsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/specificinstructionapprovals']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('specificInstructionApprovals')]);