// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { SpecificCriteriaReview } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component';

  name: "app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritreview",
  url: "/workorderstepspeccritreview",
  component: SpecificCriteriaReview,
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workorderstepspeccritreview',
//   loadComponent: () => import('./workorderstepspeccritreview.component').then(m => m.SpecificCriteriaReview),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workorderstepspeccritreview'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('workOrderStepSpecCritReview')])