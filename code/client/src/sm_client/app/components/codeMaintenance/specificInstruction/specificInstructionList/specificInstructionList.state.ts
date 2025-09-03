// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// 'use strict';
'use strict';

import { SpecificInstructionListComponent } from "./specificInstructionList.component";

  name: "app.codemaintenance.specificinstruction.specificinstructionlist",
  url: "/specificinstructionlist",
  component: SpecificInstructionListComponent
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'specificinstructionlist',
//   loadComponent: () => import('./specificinstructionlist.component').then(m => m.SpecificInstructionListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/specificinstructionlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('specificInstructionList')]);