// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { WorkInstructionSpecificInstructionsListComponent } from '../../../workInstructionSpecificInstructions/workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.component';

  name: "app.workinstruction.workordersteprelation.workorderstepspecificinstructions.workorderstepspecificinstructionslist",
  url: "/workorderstepspecificinstructionslist",
  component: WorkInstructionSpecificInstructionsListComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workorderstepspecificinstructionslist',
//   loadComponent: () => import('./workinstructionspecificinstructionslist.component').then(m => m.WorkInstructionSpecificInstructionsListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workorderstepspecificinstructionslist'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('WorkInstructionSpecificInstructionsList')])