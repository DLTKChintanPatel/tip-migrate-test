import { Routes } from '@angular/router';

export const SpecificCalibrationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./specificCalibration.component').then(m => m.SpecificCalibrationComponent),
    children: [
      {
        path: '',
        redirectTo: 'specificcalibrationquery',
        pathMatch: 'full'
      },

      // Specific Calibration Query
      {
        path: 'specificcalibrationquery',
        loadComponent: () => import('./specificCalibrationQuery/specificCalibrationQuery.component').then(m => m.SpecificCalibrationQueryComponent)
      },

      // Specific Calibration List
      {
        path: 'specificcalibrationlist',
        loadComponent: () => import('./specificCalibrationList/specificCalibrationList.component').then(m => m.SpecificCalibrationListComponent)
      },

      // Specific Calibration Detail
      {
        path: 'specificcalibrationdetail',
        loadComponent: () => import('./specificCalibrationDetail/specificCalibrationDetail.component').then(m => m.SpecificCalibrationDetailComponent)
      }
    ]
  }
];
