import { Routes } from '@angular/router';

export const ExportClassificationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./exportClassification.component').then(m => m.ExportClassification),
    children: [
      {
        path: '',
        redirectTo: 'exportclassificationquery',
        pathMatch: 'full'
      },
      {
        path: 'exportclassificationquery',
        loadComponent: () => import('./exportClassificationQuery/exportClassificationQuery.component').then(m => m.ExportClassificationQuery)
      },
      {
        path: 'exportclassificationlist',
        loadComponent: () => import('./exportClassificationList/exportClassificationList.component').then(m => m.ExportClassificationList)
      },
      {
        path: 'exportclassificationformview',
        loadComponent: () => import('./exportClassificationFormView/exportClassificationFormView.component').then(m => m.ExportClassificationFormView)
      }
    ]
  }
];
