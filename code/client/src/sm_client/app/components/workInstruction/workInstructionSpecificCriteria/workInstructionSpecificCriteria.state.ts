// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { SpecificCriteria } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteria.component';

  name: "app.workinstruction.workinstructionspecificcriteria",
  url: "/workinstructionspecificcriteria",
  component: SpecificCriteria,
  abstract: true,
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workinstructionspecificcriteria',
//   loadComponent: () => import('./workinstructionspecificcriteria.component').then(m => m.SpecificCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workinstructionspecificcriteria'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workInstructionSpecificCriteria')])