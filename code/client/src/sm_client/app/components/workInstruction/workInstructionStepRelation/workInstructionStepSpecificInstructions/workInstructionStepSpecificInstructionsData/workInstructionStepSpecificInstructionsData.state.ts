// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { WorkInstructionSpecificInstructionsDataComponent } from '../../../workInstructionSpecificInstructions/workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData.component';

  name: "app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions.workinstructionstepspecificinstructionsdata";
  url: "/workinstructionstepspecificinstructionsdata";
  component: WorkInstructionSpecificInstructionsDataComponent,
  params: {
    "accessType": null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workinstructionstepspecificinstructionsdata',
//   loadComponent: () => import('./workinstructionstepspecificinstructionsdata.component').then(m => m.WorkInstructionSpecificInstructionsDataComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workinstructionstepspecificinstructionsdata'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workInstructionStepSpecificInstructionsData')])