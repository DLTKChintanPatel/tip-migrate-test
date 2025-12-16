import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Default Calibration Routes
 *
 * Routing for default calibration configuration including:
 * - Default Calibration Detail view
 *
 * Route structure:
 * - Default Calibration Detail: Calibration configuration (default)
 */
const routes: Routes = [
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

export const DefaultCalibrationRoute = applyUnsavedChangesGuard(routes);
