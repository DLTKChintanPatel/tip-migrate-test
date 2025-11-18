// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const riCommonCriteriaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./riCommonCriteria.component').then(m => m.RiCommonCriteria),
    children: [
      {
        path: '',
        redirectTo: 'ricommoncriteriaquery',
        pathMatch: 'full'
      },
      {
        path: 'ricommoncriteriaquery',
        loadComponent: () => import('./riCommonCriteriaQuery/riCommonCriteriaQuery.component').then(m => m.RiCommonCriteriaQuery)
      },
      {
        path: 'ricommoncriterialist',
        loadComponent: () => import('./riCommonCriteriaList/riCommonCriteriaList.component').then(m => m.RiCommonCriteriaList)
      },
      {
        path: 'ricommoncriteriadetail',
        loadComponent: () => import('./riCommonCriteriaDetail/riCommonCriteriaDetail.component').then(m => m.RiCommonCriteriaDetail)
      },
      {
        path: 'ricommoncriteriareview',
        loadComponent: () => import('./riCommonCriteriaReview/riCommonCriteriaReview.component').then(m => m.RiCommonCriteriaReview)
      },
      {
        path: 'ricommoncriteriausage',
        loadComponent: () => import('./riCommonCriteriaUsage/riCommonCriteriaUsage.component').then(m => m.RiCommonCriteriaUsage)
      }
    ]
  }
];
