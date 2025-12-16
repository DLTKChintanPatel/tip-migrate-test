import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * CM Escalation Routes
 *
 * Routing for Change Management escalation configuration including:
 * - Escalation query and search
 * - Escalation listing
 * - Escalation form view for create/edit
 *
 * Route structure:
 * - Query: Escalation search and query interface (default)
 * - List: Escalation listing view
 * - Form View: Escalation creation and editing
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./cmEscalation.component').then(m => m.CmEscalation),
    children: [
      {
        path: '',
        redirectTo: 'cmescalationquery',
        pathMatch: 'full'
      },

      // CM Escalation Query
      {
        path: 'cmescalationquery',
        loadComponent: () => import('./cmEscalationQuery/cmEscalationQuery.component').then(m => m.CmEscalationQuery)
      },

      // CM Escalation List
      {
        path: 'cmescalationlist',
        loadComponent: () => import('./cmEscalationList/cmEscalationList.component').then(m => m.CmEscalationList)
      },

      // CM Escalation Form View
      {
        path: 'cmescalationformview',
        loadComponent: () => import('./cmEscalationFormView/cmEscalationFormView.component').then(m => m.CmEscalationFormView)
      }
    ]
  }
];

export const CmEscalationRoute = applyUnsavedChangesGuard(routes);
