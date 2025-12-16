import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * Part Group to Common Relation Routes
 *
 * Routing for part group to common criteria relation management including:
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
    loadComponent: () => import('./partGroupToCommonRelation.component').then(m => m.PartGroupToCommonRelation),
    children: [
      {
        path: '',
        redirectTo: 'partgrouptocommonquery',
        pathMatch: 'full'
      },

      // Part Group to Common Query
      {
        path: 'partgrouptocommonquery',
        loadComponent: () => import('./partGroupToCommonQuery/partGroupToCommonQuery.component').then(m => m.PartGroupToCommonQuery)
      },

      // Part Group to Common List
      {
        path: 'partgrouptocommonlist',
        loadComponent: () => import('./partGroupToCommonList/partGroupToCommonList.component').then(m => m.PartGroupToCommonList)
      },

      // Part Group to Common Criteria
      {
        path: 'partgrouptocommoncriteria',
        loadComponent: () => import('./partGroupToCommonCriteria/partGroupToCommonCriteria.component').then(m => m.PartGroupToCommonCriteria)
      }
    ]
  }
];

export const PartGroupToCommonRelationRoute = applyUnsavedChangesGuard(routes);
