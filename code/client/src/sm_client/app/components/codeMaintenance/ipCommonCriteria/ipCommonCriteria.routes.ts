import { Routes } from '@angular/router';

export const IpCommonCriteriaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./ipCommonCriteria.component').then(m => m.IpCommonCriteria),
    children: [
      {
        path: '',
        redirectTo: 'ipcommoncriteriaquery',
        pathMatch: 'full'
      },

      // IP Common Criteria Query
      {
        path: 'ipcommoncriteriaquery',
        loadComponent: () => import('./ipCommonCriteriaQuery/ipCommonCriteriaQuery.component').then(m => m.IpCommonCriteriaQuery)
      },

      // IP Common Criteria List
      {
        path: 'ipcommoncriterialist',
        loadComponent: () => import('./ipCommonCriteriaList/ipCommonCriteriaList.component').then(m => m.IpCommonCriterialist)
      },

      // IP Common Criteria Detail
      {
        path: 'ipcommoncriteriadetail',
        loadComponent: () => import('./ipCommonCriteriaDetail/ipCommonCriteriaDetail.component').then(m => m.IpCommonCriteriaDetail)
      },

      // IP Common Criteria Review
      {
        path: 'ipcommoncriteriareview',
        loadComponent: () => import('./ipCommonCriteriaReview/ipCommonCriteriaReview.component').then(m => m.IpCommonCriteriaReview)
      }
    ]
  }
];
