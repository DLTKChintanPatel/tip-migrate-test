import { Routes } from '@angular/router';

export const TmSurveyFollowUpFreqRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmSurveyFollowUpFreq.component').then(m => m.TmSurveyFollowUpFreq),
    children: [
      {
        path: '',
        redirectTo: 'tmsurveyfollowupfreqquery',
        pathMatch: 'full'
      },
      {
        path: 'tmsurveyfollowupfreqquery',
        loadComponent: () => import('./tmSurveyFollowUpFreqQuery/tmSurveyFollowUpFreqQuery.component').then(m => m.TmSurveyFollowUpFreqQuery)
      },
      {
        path: 'tmsurveyfollowupfreqlist',
        loadComponent: () => import('./tmSurveyFollowUpFreqList/tmSurveyFollowUpFreqList.component').then(m => m.TmSurveyFollowUpFreqList)
      },
      {
        path: 'tmsurveyfollowupfreqformview',
        loadComponent: () => import('./tmSurveyFollowUpFreqFormView/tmSurveyFollowUpFreqFormView.component').then(m => m.TmSurveyFollowUpFreqFormView)
      }
    ]
  }
];
