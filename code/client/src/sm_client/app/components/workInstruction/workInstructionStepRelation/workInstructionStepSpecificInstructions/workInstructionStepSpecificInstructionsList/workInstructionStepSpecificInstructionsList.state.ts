// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { WorkInstructionSpecificInstructionsListComponent } from '../../../workInstructionSpecificInstructions/workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.component';

    name: "app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionslist",
    url: "/workinstructionstepspecificinstructionslist",
    component: WorkInstructionSpecificInstructionsListComponent;
    params: {
      "accessType": null
    }
  };*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workinstructionstepspecificinstructionslist',
//   loadComponent: () => import('./workinstructionspecificinstructionslist.component').then(m => m.WorkInstructionSpecificInstructionsListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workinstructionstepspecificinstructionslist'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('WorkInstructionSpecificInstructionsList')])