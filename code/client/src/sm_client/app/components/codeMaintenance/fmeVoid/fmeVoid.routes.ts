import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * FME Void Screen Routes (Tier 3)
 *
 * Defines routes for the FME Void screen and its child views.
 * Colocated with the fmeVoid component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeVoid.component').then(m => m.FmeVoid),
    children: [
      {
        path: '',
        redirectTo: 'fmevoidlist',
        pathMatch: 'full'
      },
      {
        path: 'fmevoidlist',
        loadComponent: () => import('./fmeVoidList/fmeVoidList.component').then(m => m.FmeVoidList)
      },
      {
        path: 'fmevoidform',
        loadComponent: () => import('./fmeVoidFormView/fmeVoidFormView.component').then(m => m.FmeVoidFormView)
      },
      {
        path: 'fmevoidquery',
        loadComponent: () => import('./fmeVoidQuery/fmeVoidQuery.component').then(m => m.FmeVoidQuery)
      }
    ]
  }
];

export const FmeVoidRoutes = applyUnsavedChangesGuard(routes);
