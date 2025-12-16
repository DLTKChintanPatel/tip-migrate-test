import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./detectionControl.component').then(m => m.DetectionControl),
    children: [
      {
        path: '',
        redirectTo: 'detectioncontrolquery',
        pathMatch: 'full'
      },
      {
        path: 'detectioncontrolquery',
        loadComponent: () => import('./detectionControlQuery/detectionControlQuery.component').then(m => m.DetectionControlQuery)
      },
      {
        path: 'detectioncontrollist',
        loadComponent: () => import('./detectionControlList/detectionControlList.component').then(m => m.DetectionControlList)
      },
      {
        path: 'detectioncontrolformview',
        loadComponent: () => import('./detectionControlFormView/detectionControlFormView.component').then(m => m.DetectionControlFormView)
      }
    ]
  }
];

export const detectionControlRoute = applyUnsavedChangesGuard(routes);
