import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Change Disposition Routes
 *
 * Routing for change disposition code table management including:
 * - Disposition query and search
 * - Disposition listing
 * - Disposition form view for create/edit
 *
 * Route structure:
 * - Query: Disposition search and query interface (default)
 * - List: Disposition listing view
 * - Form View: Disposition creation and editing
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./changeDisposition.component').then(m => m.ChangeDisposition),
    children: [
      {
        path: '',
        redirectTo: 'changedispositionquery',
        pathMatch: 'full'
      },
      {
        path: 'changedispositionquery',
        loadComponent: () => import('./changeDispositionQuery/changeDispositionQuery.component').then(m => m.ChangeDispositionQuery)
      },
      {
        path: 'changedispositionlist',
        loadComponent: () => import('./changeDispositionList/changeDispositionList.component').then(m => m.ChangeDispositionList)
      },
      {
        path: 'changedispositionformview',
        loadComponent: () => import('./changeDispositionFormView/changeDispositionFormView.component').then(m => m.ChangeDispositionFormView)
      }
    ]
  }
];

export const ChangeDispositionRoute = applyUnsavedChangesGuard(routes);
