// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { WorkInstructionSpecificInstructionsComponent } from '../../workInstructionSpecificInstructions/workInstructionSpecificInstructions.component';

  name: "app.workinstruction.workinstructionsteprelation.workinstructionstepspecificinstructions",
  url: "/workinstructionstepspecificinstructions",
  component: WorkInstructionSpecificInstructionsComponent,
  abstract: true,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workinstructionstepspecificinstructions',
//   loadComponent: () => import('./workinstructionstepspecificinstructions.component').then(m => m.WorkInstructionSpecificInstructionsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workinstructionstepspecificinstructions'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('WorkInstructionStepSpecificInstructions')])