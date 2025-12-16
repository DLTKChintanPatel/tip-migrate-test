import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./riSpecificCriteria.component').then(m => m.RiSpecificCriteria),
    children: [
      {
        path: '',
        redirectTo: 'rispecificcriteriaquery',
        pathMatch: 'full'
      },
      {
        path: 'rispecificcriteriaquery',
        loadComponent: () => import('./riSpecificCriteriaQuery/riSpecificCriteriaQuery.component').then(m => m.RiSpecificCriteriaQuery)
      },
      {
        path: 'rispecificcriterialist',
        loadComponent: () => import('./riSpecificCriteriaList/riSpecificCriteriaList.component').then(m => m.RiSpecificCriteriaList)
      },
      {
        path: 'rispecificcriteriaformview',
        loadComponent: () => import('./riSpecificCriteriaFormView/riSpecificCriteriaFormView.component').then(m => m.RiSpecificCriteriaFormView)
      },
      {
        path: 'rispecificcriteriareview',
        loadComponent: () => import('./riSpecificCriteriaReview/riSpecificCriteriaReview.component').then(m => m.RiSpecificCriteriaReview)
      },
      {
        path: 'rispecificcriteriausage',
        loadComponent: () => import('./riSpecificCriteriaUsage/riSpecificCriteriaUsage.component').then(m => m.RiSpecificCriteriaUsage)
      }
    ]
  }
];

export const riSpecificCriteriaRoute = applyUnsavedChangesGuard(routes);
