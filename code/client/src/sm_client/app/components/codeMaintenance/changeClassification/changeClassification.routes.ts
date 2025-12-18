import { Routes } from '@angular/router';

export const ChangeClassificationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./changeClassification.component').then(m => m.ChangeClassification),
    children: [
      {
        path: '',
        redirectTo: 'changeclassificationquery',
        pathMatch: 'full'
      },
      {
        path: 'changeclassificationquery',
        loadComponent: () => import('./changeClassificationQuery/changeClassificationQuery.component').then(m => m.ChangeClassificationQuery)
      },
      {
        path: 'changeclassificationlist',
        loadComponent: () => import('./changeClassificationList/changeClassificationList.component').then(m => m.ChangeClassificationList)
      },
      {
        path: 'changeclassificationformview',
        loadComponent: () => import('./changeClassificationFormView/changeClassificationFormView.component').then(m => m.ChangeClassificationFormView)
      }
    ]
  }
];
