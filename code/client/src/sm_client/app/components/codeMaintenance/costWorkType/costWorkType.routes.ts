import { Routes } from '@angular/router';

export const CostWorkTypeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./costWorkType.component').then(m => m.CostWorkType),
    children: [
      {
        path: '',
        redirectTo: 'costworktypequery',
        pathMatch: 'full'
      },
      {
        path: 'costworktypequery',
        loadComponent: () => import('./costWorkTypeQuery/costWorkTypeQuery.component').then(m => m.CostWorkTypeQuery)
      },
      {
        path: 'costworktypelist',
        loadComponent: () => import('./costWorkTypeList/costWorkTypeList.component').then(m => m.CostWorkTypeList)
      },
      {
        path: 'costworktypeformview',
        loadComponent: () => import('./costWorkTypeFormView/costWorkTypeFormView.component').then(m => m.CostWorkTypeFormView)
      }
    ]
  }
];
