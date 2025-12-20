import { Routes } from '@angular/router';

export const cahumanfactorycategoryRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./caHumanFactoryCategory.component').then(m => m.CaHumanFactoryCategory),
    children: [
        {
            path: '',
            redirectTo: 'cahumanfactorycategoryquery',
            pathMatch: 'full'
        },
        {
            path: 'cahumanfactorycategoryquery',
            loadComponent: () => import('./caHumanFactoryCategoryQuery/caHumanFactoryCategoryQuery.component').then(m => m.CaHumanFactoryCategoryQuery)
        },
        {
            path: 'cahumanfactorycategorylist',
            loadComponent: () => import('./caHumanFactoryCategoryList/caHumanFactoryCategoryList.component').then(m => m.CaHumanFactoryCategoryList)
        },
        {
            path: 'cahumanfactorycategoryformview',
            loadComponent: () => import('./caHumanFactoryCategoryFormView/caHumanFactoryCategoryFormView.component').then(m => m.CaHumanFactoryCategoryFormView)
        }
    ]
  }
];