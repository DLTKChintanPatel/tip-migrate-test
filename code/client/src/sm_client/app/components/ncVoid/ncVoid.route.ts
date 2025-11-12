// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const ncVoidRoute: Routes = [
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
