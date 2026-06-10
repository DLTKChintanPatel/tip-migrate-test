import { Routes } from '@angular/router';

export const FmeVoidRoutes: Routes = [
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
