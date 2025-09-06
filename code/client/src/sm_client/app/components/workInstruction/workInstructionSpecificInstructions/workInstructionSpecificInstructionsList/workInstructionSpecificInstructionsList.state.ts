// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
// 'use strict';
'use strict';

import { WorkInstructionSpecificInstructionsListComponent } from "./workInstructionSpecificInstructionsList.component";

  name: "app.workinstruction.workinstructionspecificinstructions.workinstructionspecificinstructionslist",
  url: "/workinstructionspecificinstructions",
  component: WorkInstructionSpecificInstructionsListComponent
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workinstructionspecificinstructions',
//   loadComponent: () => import('./workinstructionspecificinstructionslist.component').then(m => m.WorkInstructionSpecificInstructionsListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workinstructionspecificinstructions'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('WorkInstructionSpecificInstructionsList')])