import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Specific Calibration Routes
 *
 * Routing for specific calibration management including:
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

export const SpecificCalibrationRoute = applyUnsavedChangesGuard(routes);
