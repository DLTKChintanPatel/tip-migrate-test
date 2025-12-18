import { Routes } from '@angular/router';

export const TmJobTypeRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmJobType.component').then(m => m.TmJobType),
    children: [
      {
        path: '',
        redirectTo: 'tmjobtypequery',
        pathMatch: 'full'
      },
      {
        path: 'tmjobtypequery',
        loadComponent: () => import('./tmJobTypeQuery/tmJobTypeQuery.component').then(m => m.TmJobTypeQuery)
      },
      {
        path: 'tmjobtypelist',
        loadComponent: () => import('./tmJobTypeList/tmJobTypeList.component').then(m => m.TmJobTypeList)
      },
      {
        path: 'tmjobtypeformview',
        loadComponent: () => import('./tmJobTypeFormView/tmJobTypeFormView.component').then(m => m.TmJobTypeFormView)
      }
    ]
  }
];
