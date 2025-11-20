import { Routes } from '@angular/router';

/**
 * TM Job Type Routes (Tier 4)
 *
 * Defines routes for the TM Job Type screen and its child views.
 * Colocated with the tmJobType component for better maintainability.
 */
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
