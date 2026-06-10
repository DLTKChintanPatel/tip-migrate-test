import { Routes } from '@angular/router';

export const TmPersonnelClassRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmPersonnelClass.component').then(m => m.TmPersonnelClassComponent),
    children: [
      {
        path: '',
        redirectTo: 'tmpersonnelclassquery',
        pathMatch: 'full'
      },
      {
        path: 'tmpersonnelclassquery',
        loadComponent: () => import('./tmPersonnelClassQuery/tmPersonnelClassQuery.component').then(m => m.TmPersonnelClassQuery)
      },
      {
        path: 'tmpersonnelclasslist',
        loadComponent: () => import('./tmPersonnelClassList/tmPersonnelClassList.component').then(m => m.TmPersonnelClassList)
      },
      {
        path: 'tmpersonnelclassformview',
        loadComponent: () => import('./tmPersonnelClassFormView/tmPersonnelClassFormView.component').then(m => m.TmPersonnelClassFormView)
      }
    ]
  }
];
