// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmSurveyFollowUpFreqQuery} from './tmSurveyFollowUpFreqQuery.component';

  name: "app.codemaintenance.tmsurveyfollowupfreq.tmsurveyfollowupfreqquery",
  url: "/tmsurveyfollowupfreqquery",
  component: TmSurveyFollowUpFreqQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmsurveyfollowupfreqquery',
//   loadComponent: () => import('./tmsurveyfollowupfreqquery.component').then(m => m.TmSurveyFollowUpFreqQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmsurveyfollowupfreqquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmSurveyFollowUpFreqQuery')]);