import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * TM Survey Follow-up Frequency Routes
 *
 * Defines routes for the TM Survey Follow-up Frequency screen and its child views.
 * Colocated with the tmSurveyFollowUpFreq component for better maintainability.
 */
const routes: Routes = [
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

export const TmSurveyFollowUpFreqRoutes = applyUnsavedChangesGuard(routes);
