import { Routes } from '@angular/router';

export const TmTrainingTypeRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmTrainingType.component').then(m => m.TmTrainingType),
    children: [
      {
        path: '',
        redirectTo: 'tmtrainingtypequery',
        pathMatch: 'full'
      },
      {
        path: 'tmtrainingtypequery',
        loadComponent: () => import('./tmTrainingTypeQuery/tmTrainingTypeQuery.component').then(m => m.TmTrainingTypeQuery)
      },
      {
        path: 'tmtrainingtypelist',
        loadComponent: () => import('./tmTrainingTypeList/tmTrainingTypeList.component').then(m => m.TmTrainingTypeList)
      },
      {
        path: 'tmtrainingtypeformview',
        loadComponent: () => import('./tmTrainingTypeFormView/tmTrainingTypeFormView.component').then(m => m.TmTrainingTypeFormView)
      }
    ]
  }
];
