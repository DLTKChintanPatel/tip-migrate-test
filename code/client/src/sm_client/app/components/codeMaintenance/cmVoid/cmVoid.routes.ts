import { Routes } from '@angular/router';

export const CmVoidRoute: Routes = [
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
