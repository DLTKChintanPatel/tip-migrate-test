import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * GT Escalation Routes
 *
 * Routing for Gage & Tool escalation configuration including:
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
    loadComponent: () => import('./gtEscalation.component').then(m => m.GtEscalation),
    children: [
      {
        path: '',
        redirectTo: 'gtescalationquery',
        pathMatch: 'full'
      },

      // GT Escalation Query
      {
        path: 'gtescalationquery',
        loadComponent: () => import('./gtEscalationQuery/gtEscalationQuery.component').then(m => m.GtEscalationQuery)
      },

      // GT Escalation List
      {
        path: 'gtescalationlist',
        loadComponent: () => import('./gtEscalationList/gtEscalationList.component').then(m => m.GtEscalationList)
      },

      // GT Escalation Form View
      {
        path: 'gtescalationformview',
        loadComponent: () => import('./gtEscalationFormView/gtEscalationFormView.component').then(m => m.GtEscalationFormView)
      }
    ]
  }
];

export const GtEscalationRoute = applyUnsavedChangesGuard(routes);
