import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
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

export const ExportClassificationRoute = applyUnsavedChangesGuard(routes);
