import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Change Priority Routes
 *
 * Routing for change priority code table management including:
 * - Priority query and search
 * - Priority listing
 * - Priority form view for create/edit
 *
 * Route structure:
 * - Query: Priority search and query interface (default)
 * - List: Priority listing view
 * - Form View: Priority creation and editing
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./changePriority.component').then(m => m.ChangePriority),
    children: [
      {
        path: '',
        redirectTo: 'changepriorityquery',
        pathMatch: 'full'
      },
      {
        path: 'changepriorityquery',
        loadComponent: () => import('./changePriorityQuery/changePriorityQuery.component').then(m => m.ChangePriorityQuery)
      },
      {
        path: 'changeprioritylist',
        loadComponent: () => import('./changePriorityList/changePriorityList.component').then(m => m.ChangePriorityList)
      },
      {
        path: 'changepriorityformview',
        loadComponent: () => import('./changePriorityFormView/changePriorityFormView.component').then(m => m.ChangePriorityFormView)
      }
    ]
  }
];

export const ChangePriorityRoute = applyUnsavedChangesGuard(routes);
