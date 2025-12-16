import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * CM Void Routes
 *
 * Routing for Change Management void/reversal operations including:
 * - Void query and search
 * - Void listing
 * - Void form view for execution
 *
 * Route structure:
 * - Query: Void search and query interface (default)
 * - List: Void listing view
 * - Form View: Void execution form
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./cmVoid.component').then(m => m.CmVoid),
    children: [
      {
        path: '',
        redirectTo: 'cmvoidquery',
        pathMatch: 'full'
      },

      // CM Void Query
      {
        path: 'cmvoidquery',
        loadComponent: () => import('./cmVoidQuery/cmVoidQuery.component').then(m => m.CmVoidQuery)
      },

      // CM Void List
      {
        path: 'cmvoidlist',
        loadComponent: () => import('./cmVoidList/cmVoidList.component').then(m => m.CmVoidList)
      },

      // CM Void Form View
      {
        path: 'cmvoidformview',
        loadComponent: () => import('./cmVoidFormView/cmVoidFormView.component').then(m => m.CmVoidFormView)
      }
    ]
  }
];

export const CmVoidRoute = applyUnsavedChangesGuard(routes);
