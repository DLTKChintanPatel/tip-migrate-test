import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * Operation to Common Relation Routes
 *
 * Routing for operation to common criteria relation management including:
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
    loadComponent: () => import('./operationToCommonRelation.component').then(m => m.OperationToCommonRelation),
    children: [
      {
        path: '',
        redirectTo: 'operationtocommonquery',
        pathMatch: 'full'
      },

      // Operation to Common Query
      {
        path: 'operationtocommonquery',
        loadComponent: () => import('./operationToCommonQuery/operationToCommonQuery.component').then(m => m.OperationToCommonQuery)
      },

      // Operation to Common List
      {
        path: 'operationtocommonlist',
        loadComponent: () => import('./operationToCommonList/operationToCommonList.component').then(m => m.OperationToCommonList)
      },

      // Operation to Common Criteria
      {
        path: 'operationtocommoncriteria',
        loadComponent: () => import('./operationToCommonCrit/operationToCommonCrit.component').then(m => m.OperationToCommonCrit)
      }
    ]
  }
];

export const OperationToCommonRelationRoute = applyUnsavedChangesGuard(routes);
