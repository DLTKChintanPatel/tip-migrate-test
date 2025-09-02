// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SurveyApprovalFormView} from './surveyApprovalFormView.component';

  name: "app.codemaintenance.surveyapproval.surveyapprovalformview",
  url: "/surveyapprovalformview",
  component: SurveyApprovalFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'surveyapprovalformview',
//   loadComponent: () => import('./surveyapprovalformview.component').then(m => m.SurveyApprovalFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/surveyapprovalformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('surveyApprovalFormView')]);