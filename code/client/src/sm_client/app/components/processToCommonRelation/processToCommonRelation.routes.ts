import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * Process to Common Relation Routes
 *
 * Routing for process to common criteria relation management including:
 * - Relation query and search
 * - Relation listing
 * - Relation criteria configuration
 *
 * Route structure:
 * - Query: Relation search and query interface (default)
 * - List: Relation listing view
 * - Criteria: Relation criteria configuration
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./processToCommonRelation.component').then(m => m.ProcessToCommonRelation),
    children: [
      {
        path: '',
        redirectTo: 'processtocommonrelationquery',
        pathMatch: 'full'
      },

      // Process to Common Relation Query
      {
        path: 'processtocommonrelationquery',
        loadComponent: () => import('./processToCommonRelationQuery/processToCommonRelationQuery.component').then(m => m.ProcessToCommonRelationQuery)
      },

      // Process to Common Relation List
      {
        path: 'processtocommonrelationlist',
        loadComponent: () => import('./processToCommonRelationList/processToCommonRelationList.component').then(m => m.ProcessToCommonRelationList)
      },

      // Process to Common Criteria
      {
        path: 'processtocommoncriteria',
        loadComponent: () => import('./processToCommonCriteria/processToCommonCriteria.component').then(m => m.ProcessToCommonCriteria)
      }
    ]
  }
];

export const ProcessToCommonRelationRoute = applyUnsavedChangesGuard(routes);
