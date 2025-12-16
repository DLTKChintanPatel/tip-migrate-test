import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * IP Commodity to Common Relation Routes
 *
 * Routing for IP commodity to common criteria relation management including:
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
    loadComponent: () => import('./commodityToCommonRelation.component').then(m => m.CommodityToCommonRelation),
    children: [
      {
        path: '',
        redirectTo: 'commoditytocommonquery',
        pathMatch: 'full'
      },

      // Commodity to Common Query
      {
        path: 'commoditytocommonquery',
        loadComponent: () => import('./commodityToCommonRelationQuery/commodityToCommonRelationQuery.component').then(m => m.CommodityToCommonQuery)
      },

      // Commodity to Common List
      {
        path: 'commoditytocommonlist',
        loadComponent: () => import('./commodityToCommonRelationList/commodityToCommonRelationList.component').then(m => m.CommodityToCommonList)
      },

      // Commodity to Common Criteria
      {
        path: 'commoditytocommoncriteria',
        loadComponent: () => import('./commodityToCommonRelationFormView/commodityToCommonRelationFormView.component').then(m => m.CommodityToCommonCriteria)
      }
    ]
  }
];

export const IpCommodityToCommonRelationRoute = applyUnsavedChangesGuard(routes);
