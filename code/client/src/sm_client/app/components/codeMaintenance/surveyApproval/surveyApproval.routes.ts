import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./surveyApproval.component').then(m => m.SurveyApproval),
    children: [
      {
        path: '',
        redirectTo: 'surveyapprovalquery',
        pathMatch: 'full'
      },
      {
        path: 'surveyapprovalquery',
        loadComponent: () => import('./surveyApprovalQuery/surveyApprovalQuery.component').then(m => m.SurveyApprovalQuery)
      },
      {
        path: 'surveyapprovallist',
        loadComponent: () => import('./surveyApprovalList/surveyApprovalList.component').then(m => m.SurveyApprovalList)
      },
      {
        path: 'surveyapprovalformview',
        loadComponent: () => import('./surveyApprovalFormView/surveyApprovalFormView.component').then(m => m.SurveyApprovalFormView)
      }
    ]
  }
];
export const SurveyApprovalRoute = applyUnsavedChangesGuard(routes);
