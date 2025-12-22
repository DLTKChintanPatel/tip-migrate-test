import { Routes } from '@angular/router';

export const IndustrialSecurityClassificationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./industrialSecurityClassification.component').then(m => m.IndustrialSecurityClassification),
    children: [
      {
        path: '',
        redirectTo: 'industrialsecurityclassificationquery',
        pathMatch: 'full'
      },
      {
        path: 'industrialsecurityclassificationquery',
        loadComponent: () => import('./industrialSecurityClassificationQuery/industrialSecurityClassificationQuery.component').then(m => m.IndustrialSecurityClassificationQuery)
      },
      {
        path: 'industrialsecurityclassificationlist',
        loadComponent: () => import('./industrialSecurityClassificationList/industrialSecurityClassificationList.component').then(m => m.IndustrialSecurityClassificationList)
      },
      {
        path: 'industrialsecurityclassificationformview',
        loadComponent: () => import('./industrialSecurityClassificationFormView/industrialSecurityClassificationFormView.component').then(m => m.IndustrialSecurityClassificationFormView)
      }
    ]
  }
];
