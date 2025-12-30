import { Routes } from '@angular/router';

export const DefaultCalibrationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./defaultCalibration.component').then(m => m.DefaultCalibration),
    children: [
      {
        path: '',
        redirectTo: 'defaultcalibrationdetail',
        pathMatch: 'full'
      },
      {
        path: 'defaultcalibrationdetail',
        loadComponent: () => import('./defaultCalibrationDetail/defaultCalibrationDetail.component').then(m => m.DefaultCalibrationDetail)
      }
    ]
  }
];
