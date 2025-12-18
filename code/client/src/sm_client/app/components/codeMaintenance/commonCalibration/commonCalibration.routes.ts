import { Routes } from '@angular/router';

export const CommonCalibrationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./commonCalibration.component').then(m => m.CommonCalibrationComponent),
    children: [
      {
        path: '',
        redirectTo: 'commoncalibrationquery',
        pathMatch: 'full'
      },

      // Common Calibration Query
      {
        path: 'commoncalibrationquery',
        loadComponent: () => import('./commonCalibrationQuery/commonCalibrationQuery.component').then(m => m.CommonCalibrationQueryComponent)
      },

      // Common Calibration List
      {
        path: 'commoncalibrationlist',
        loadComponent: () => import('./commonCalibrationList/commonCalibrationList.component').then(m => m.CommonCalibrationListComponent)
      },

      // Common Calibration Detail
      {
        path: 'commoncalibrationdetail',
        loadComponent: () => import('./commonCalibrationDetail/commonCalibrationDetail.component').then(m => m.CommonCalibrationDetailComponent)
      }
    ]
  }
];
