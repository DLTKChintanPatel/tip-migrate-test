// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const RskVoidRoute: Routes = [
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
