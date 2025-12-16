import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * CM Process Report Type Routes
 *
 * Routing for Change Management process report type configuration including:
 * - Report type general settings
 * - Report type listing
 * - Report introduction configuration
 * - Report body and closing configuration
 *
 * Route structure:
 * - List: Report type listing view (default)
 * - General: General settings
 * - Introduction: Report introduction configuration
 * - Body and Closing: Report body and closing configuration
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./cmProcessReportType.component').then(m => m.CmProcessReportType),
    children: [
      {
        path: '',
        redirectTo: 'cmprocessreporttypelist',
        pathMatch: 'full'
      },

      // CM Process Report Type General
      {
        path: 'cmprocessreporttypegeneral',
        loadComponent: () => import('./cmProcessReportTypeGeneral/cmProcessReportTypeGeneral.component').then(m => m.CmProcessReportTypeGeneral)
      },

      // CM Process Report Type List
      {
        path: 'cmprocessreporttypelist',
        loadComponent: () => import('./cmProcessReportTypeList/cmProcessReportTypeList.component').then(m => m.CmProcessReportTypeList)
      },

      // CM Process Report Type Body and Closing
      {
        path: 'cmprocessreporttypebodyandclosing',
        loadComponent: () => import('./cmProcessReportTypeBodyAndClosing/cmProcessReportTypeBodyAndClosing.component').then(m => m.CmProcessReportTypeBodyAndClosing)
      },

      // CM Process Report Type Introduction
      {
        path: 'cmprocessreporttypeintroduction',
        loadComponent: () => import('./cmProcessReportTypeIntroduction/cmProcessReportTypeIntroduction.component').then(m => m.CmProcessReportTypeIntroduction)
      }
    ]
  }
];

export const CmProcessReportTypeRoute = applyUnsavedChangesGuard(routes);
