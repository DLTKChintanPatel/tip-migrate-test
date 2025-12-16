import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Common Calibration Routes
 *
 * Routing for common calibration management including:
 * - Calibration query and search
 * - Calibration listing
 * - Calibration detail view/edit
 *
 * Route structure:
 * - Query: Calibration search and query interface (default)
 * - List: Calibration listing view
 * - Detail: Calibration detail view and editing
 */
const routes: Routes = [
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

export const CommonCalibrationRoute = applyUnsavedChangesGuard(routes);
