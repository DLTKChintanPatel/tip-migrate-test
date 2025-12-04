// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const detectionControlRoute: Routes = [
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
