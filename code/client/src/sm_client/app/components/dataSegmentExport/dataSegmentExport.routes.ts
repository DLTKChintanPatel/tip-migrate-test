import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * Data Segment Export Routes
 *
 * Routing for data segment export functionality including:
 * - Data Segment Export List view
 *
 * Route structure:
 * - Data Segment Export List: Export list view (default)
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./dataSegmentExport.component').then(m => m.DataSegmentExportComponent),
    children: [
      {
        path: '',
        redirectTo: 'datasegmentexportlist',
        pathMatch: 'full'
      },
      {
        path: 'datasegmentexportlist',
        loadComponent: () => import('./dataSegmentExportList/dataSegmentExportList.component').then(m => m.DataSegmentExportListComponent)
      }
    ]
  }
];

export const DataSegmentExportRoute = applyUnsavedChangesGuard(routes);
