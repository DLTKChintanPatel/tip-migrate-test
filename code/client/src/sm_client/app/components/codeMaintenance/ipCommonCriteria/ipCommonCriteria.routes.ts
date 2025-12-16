import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * IP Common Criteria Routes
 *
 * Routing for in-process inspection common criteria management including:
 * - Criteria query and search
 * - Criteria listing
 * - Criteria detail view/edit
 * - Criteria review
 *
 * Route structure:
 * - Query: Criteria search and query interface (default)
 * - List: Criteria listing view
 * - Detail: Criteria detail view and editing
 * - Review: Criteria review and approval
 */
const routes: Routes = [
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

export const IpCommonCriteriaRoute = applyUnsavedChangesGuard(routes);
