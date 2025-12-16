import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Change Classification Routes
 *
 * Routing for change classification code table management including:
 * - Classification query and search
 * - Classification listing
 * - Classification form view for create/edit
 *
 * Route structure:
 * - Query: Classification search and query interface (default)
 * - List: Classification listing view
 * - Form View: Classification creation and editing
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./changeClassification.component').then(m => m.ChangeClassification),
    children: [
      {
        path: '',
        redirectTo: 'changeclassificationquery',
        pathMatch: 'full'
      },
      {
        path: 'changeclassificationquery',
        loadComponent: () => import('./changeClassificationQuery/changeClassificationQuery.component').then(m => m.ChangeClassificationQuery)
      },
      {
        path: 'changeclassificationlist',
        loadComponent: () => import('./changeClassificationList/changeClassificationList.component').then(m => m.ChangeClassificationList)
      },
      {
        path: 'changeclassificationformview',
        loadComponent: () => import('./changeClassificationFormView/changeClassificationFormView.component').then(m => m.ChangeClassificationFormView)
      }
    ]
  }
];

export const ChangeClassificationRoute = applyUnsavedChangesGuard(routes);
