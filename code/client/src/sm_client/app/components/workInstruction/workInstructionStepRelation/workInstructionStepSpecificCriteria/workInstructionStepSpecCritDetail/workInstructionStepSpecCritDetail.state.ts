// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { SpecificCriteriaFormView } from 'src/sm_client/app/components/codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component';

  name: "app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritdetail",
  url: "/workinstructionstepspeccritdetail",
  component: SpecificCriteriaFormView,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'workinstructionstepspeccritdetail',
//   loadComponent: () => import('./workinstructionstepspeccritdetail.component').then(m => m.SpecificCriteriaFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/workinstructionstepspeccritdetail'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('WorkInstructionStepSpecCritDetail')])