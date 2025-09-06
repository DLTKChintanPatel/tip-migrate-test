// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { SpecificCriteriaUsage } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component';

  name: "app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritusage",
  url: "/workinstructionstepspeccritusage",
  component: SpecificCriteriaUsage,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workinstructionstepspeccritusage',
//   loadComponent: () => import('./workinstructionstepspeccritusage.component').then(m => m.SpecificCriteriaUsage),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workinstructionstepspeccritusage'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('WorkInstructionStepSpecCritUsage')])