// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiskAssessmentLevelQuery } from './riskAssessmentLevelQuery.component';

  name: "app.mdriskassessmentlevel.mdriskassessmentlevelquery";
  url: "/mdriskassessmentlevelquery";
  component: RiskAssessmentLevelQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdriskassessmentlevelquery',
//   loadComponent: () => import('./riskassessmentlevelquery.component').then(m => m.RiskAssessmentLevelQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdriskassessmentlevelquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riskAssessmentLevelQuery')]);