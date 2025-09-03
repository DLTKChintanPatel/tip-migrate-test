// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// 'use strict';

import { SpecificInstructionDetailsComponent } from "./specificInstructionDetails.component";

  name: "app.codemaintenance.specificinstruction.specificinstructiondetails",
  url: "/specificinstructiondetails",
  component: SpecificInstructionDetailsComponent,
  "params":   {
    "invokeCreateNew": false,
    "initialValues":   null
  }
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'specificinstructiondetails',
//   loadComponent: () => import('./specificinstructiondetails.component').then(m => m.SpecificInstructionDetailsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/specificinstructiondetails']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('specificInstructionDetails')]);