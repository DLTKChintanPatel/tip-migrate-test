import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ncVoid.component').then(m => m.NcVoid),
    children: [
      {
        path: '',
        redirectTo: 'ncvoidquery',
        pathMatch: 'full'
      },
      {
        path: 'ncvoidquery',
        loadComponent: () => import('./ncVoidQuery/ncVoidQuery.component').then(m => m.NcVoidQuery)
      },
      {
        path: 'ncvoidlist',
        loadComponent: () => import('./ncVoidList/ncVoidList.component').then(m => m.NcVoidList)
      },
      {
        path: 'ncvoidformview',
        loadComponent: () => import('./ncVoidFormView/ncVoidFormView.component').then(m => m.NcVoidFormView)
      }
    ]
  }
];

export const ncVoidRoute = applyUnsavedChangesGuard(routes);
