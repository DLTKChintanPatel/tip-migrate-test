// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmSurveyFollowUpFreqList} from './tmSurveyFollowUpFreqList.component';

  name: "app.codemaintenance.tmsurveyfollowupfreq.tmsurveyfollowupfreqlist";
  url: "/tmsurveyfollowupfreqlist";
  component: TmSurveyFollowUpFreqList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmsurveyfollowupfreqlist',
//   loadComponent: () => import('./tmsurveyfollowupfreqlist.component').then(m => m.TmSurveyFollowUpFreqList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmsurveyfollowupfreqlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmSurveyFollowUpFreqList')]);