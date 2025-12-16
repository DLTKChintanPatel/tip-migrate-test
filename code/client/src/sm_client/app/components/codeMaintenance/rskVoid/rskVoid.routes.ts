import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * RSK Void Screen Routes (Tier 3)
 *
 * Defines routes for the RSK Void screen and its child views.
 * Colocated with the rskVoid component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./rskVoid.component').then(m => m.RskVoid),
    children: [
      {
        path: '',
        redirectTo: 'rskvoidquery',
        pathMatch: 'full'
      },
      {
        path: 'rskvoidquery',
        loadComponent: () => import('./rskVoidQuery/rskVoidQuery.component').then(m => m.RskVoidQuery)
      },
      {
        path: 'rskvoidlist',
        loadComponent: () => import('./rskVoidList/rskVoidList.component').then(m => m.RskVoidList)
      },
      {
        path: 'rskvoidform',
        loadComponent: () => import('./rskVoidFormView/rskVoidFormView.component').then(m => m.RskVoidFormView)
      }
    ]
  }
];

export const RskVoidRoute = applyUnsavedChangesGuard(routes);
