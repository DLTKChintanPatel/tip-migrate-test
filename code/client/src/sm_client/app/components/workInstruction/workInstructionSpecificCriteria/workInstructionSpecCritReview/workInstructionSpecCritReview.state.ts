// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { SpecificCriteriaReview } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component';

  name: "app.workinstruction.workinstructionspecificcriteria.workinstructionspeccritreview",
  url: "/workinstructionspeccritreview",
  component: SpecificCriteriaReview,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workinstructionspeccritreview',
//   loadComponent: () => import('./workinstructionspeccritreview.component').then(m => m.SpecificCriteriaReview),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workinstructionspeccritreview'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workInstructionSpecCritReview')])