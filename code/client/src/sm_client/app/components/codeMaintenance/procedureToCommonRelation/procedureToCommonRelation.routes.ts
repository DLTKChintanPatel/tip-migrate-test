import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Procedure to Common Relation Routes
 *
 * Routing for procedure to common criteria relation management including:
 * - Relation query and search
 * - Relation listing
 * - Relation form view for configuration
 *
 * Route structure:
 * - Query: Relation search and query interface (default)
 * - List: Relation listing view
 * - Form View: Relation configuration
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./procedureToCommonRelation.component').then(m => m.ProcedureToCommonRelation),
    children: [
      {
        path: '',
        redirectTo: 'proceduretocommonrelationquery',
        pathMatch: 'full'
      },

      // Procedure to Common Relation Query
      {
        path: 'proceduretocommonrelationquery',
        loadComponent: () => import('./procedureToCommonRelationQuery/procedureToCommonRelationQuery.component').then(m => m.ProcedureToCommonRelationQuery)
      },

      // Procedure to Common Relation List
      {
        path: 'proceduretocommonrelationlist',
        loadComponent: () => import('./procedureToCommonRelationList/procedureToCommonRelationList.component').then(m => m.ProcedureToCommonRelationList)
      },

      // Procedure to Common Relation Form View
      {
        path: 'proceduretocommonrelationformview',
        loadComponent: () => import('./procedureToCommonRelationFormView/procedureToCommonRelationFormView.component').then(m => m.ProcedureToCommonRelationFormView)
      }
    ]
  }
];

export const ProcedureToCommonRelationRoute = applyUnsavedChangesGuard(routes);
