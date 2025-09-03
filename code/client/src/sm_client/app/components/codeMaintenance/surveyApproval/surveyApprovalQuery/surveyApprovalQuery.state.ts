// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SurveyApprovalQuery} from './surveyApprovalQuery.component';

  name: "app.codemaintenance.surveyapproval.surveyapprovalquery",
  url: "/surveyapprovalquery",
  component: SurveyApprovalQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'surveyapprovalquery',
//   loadComponent: () => import('./surveyapprovalquery.component').then(m => m.SurveyApprovalQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/surveyapprovalquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('surveyApprovalQuery')]);