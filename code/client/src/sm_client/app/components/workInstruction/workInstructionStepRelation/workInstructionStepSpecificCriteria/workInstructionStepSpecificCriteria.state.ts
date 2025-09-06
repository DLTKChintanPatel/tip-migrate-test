// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
// import controller from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaState.controller';
// import { SpecificCriteriaService } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteria.service';
// import { SpecificCriteriaReview } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component';
// import { SpecificCriteriaList } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component';
// import { SpecificCriteriaFormView } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component';
// import { SpecificCriteriaUsage } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component';
import { SpecificCriteria } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteria.component';

  name: "app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria",
  url: "/workinstructionstepspecificcriteria",
  component: SpecificCriteria,
  abstract: true,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workinstructionstepspecificcriteria',
//   loadComponent: () => import('./workinstructionstepspecificcriteria.component').then(m => m.SpecificCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workinstructionstepspecificcriteria'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('WorkInstructionStepSpecificCriteria')])