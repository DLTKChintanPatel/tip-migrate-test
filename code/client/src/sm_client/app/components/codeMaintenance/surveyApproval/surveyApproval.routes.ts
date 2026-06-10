import { Routes } from '@angular/router';

export const SurveyApprovalRoute: Routes = [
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
