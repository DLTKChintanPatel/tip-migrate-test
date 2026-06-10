import { Routes } from '@angular/router';

export const TmPersonnelTypeRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmPersonnelType.component').then(m => m.TmPersonnelType),
    children: [
      {
        path: '',
        redirectTo: 'tmpersonneltypequery',
        pathMatch: 'full'
      },
      {
        path: 'tmpersonneltypequery',
        loadComponent: () => import('./tmPersonnelTypeQuery/tmPersonnelTypeQuery.component').then(m => m.TmPersonnelTypeQuery)
      },
      {
        path: 'tmpersonneltypelist',
        loadComponent: () => import('./tmPersonnelTypeList/tmPersonnelTypeList.component').then(m => m.TmPersonnelTypeList)
      },
      {
        path: 'tmpersonneltypeformview',
        loadComponent: () => import('./tmPersonnelTypeFormView/tmPersonnelTypeFormView.component').then(m => m.TmPersonnelTypeFormView)
      }
    ]
  }
];
