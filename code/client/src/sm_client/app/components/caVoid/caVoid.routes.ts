import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./caVoid.component').then(m => m.CaVoid),
    children: [
      {
        path: '',
        redirectTo: 'cavoidquery',
        pathMatch: 'full'
      },
      {
        path: 'cavoidquery',
        loadComponent: () => import('./caVoidQuery/caVoidQuery.component').then(m => m.CaVoidQuery)
      },
      {
        path: 'cavoidlist',
        loadComponent: () => import('./caVoidList/caVoidList.component').then(m => m.CaVoidList)
      },
      {
        path: 'cavoidform',
        loadComponent: () => import('./caVoidFormView/caVoidFormView.component').then(m => m.CaVoidFormView)
      }
    ]
  }
];

export const CaVoidRoute = applyUnsavedChangesGuard(routes);
