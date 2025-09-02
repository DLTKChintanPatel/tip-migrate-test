// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiskAssessmentLevelFormView } from './riskAssessmentLevelFormView.component';

  name: "app.mdriskassessmentlevel.mdriskassessmentlevelformview",
  url: "/mdriskassessmentlevelformview",
  component: RiskAssessmentLevelFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdriskassessmentlevelformview',
//   loadComponent: () => import('./riskassessmentlevelformview.component').then(m => m.RiskAssessmentLevelFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdriskassessmentlevelformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riskAssessmentLevelFormView')]);