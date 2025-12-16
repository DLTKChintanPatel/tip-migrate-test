import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Specific Criteria Routes
 *
 * Routing for specific criteria management including:
 * - Criteria query and search
 * - Criteria listing and browsing
 * - Criteria form view for create/edit
 * - Criteria review and approval
 * - Criteria usage tracking
 *
 * Route structure:
 * - Query: Criteria search and query interface (default)
 * - List: Criteria listing view
 * - Form View: Criteria creation and editing
 * - Review: Criteria review and approval
 * - Usage: Criteria usage tracking
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./specificCriteria.component').then(m => m.SpecificCriteria),
    children: [
      {
        path: '',
        redirectTo: 'specificcriteriaquery',
        pathMatch: 'full'
      },

      // Specific Criteria Query
      {
        path: 'specificcriteriaquery',
        loadComponent: () => import('./specificCriteriaQuery/specificCriteriaQuery.component').then(m => m.SpecificCriteriaQuery)
      },

      // Specific Criteria List
      {
        path: 'specificcriterialist',
        loadComponent: () => import('./specificCriteriaList/specificCriteriaList.component').then(m => m.SpecificCriteriaList)
      },

      // Specific Criteria Form View
      {
        path: 'specificcriteriaformview',
        loadComponent: () => import('./specificCriteriaFormView/specificCriteriaFormView.component').then(m => m.SpecificCriteriaFormView)
      },

      // Specific Criteria Review
      {
        path: 'specificcriteriareview',
        loadComponent: () => import('./specificCriteriaReview/specificCriteriaReview.component').then(m => m.SpecificCriteriaReview)
      },

      // Specific Criteria Usage
      {
        path: 'specificcriteriausage',
        loadComponent: () => import('./specificCriteriaUsage/specificCriteriaUsage.component').then(m => m.SpecificCriteriaUsage)
      }
    ]
  }
];

export const SpecificCriteriaRoute = applyUnsavedChangesGuard(routes);
