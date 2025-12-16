import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * First Article Inspection (FAI) Routes
 *
 * Routing for first article inspection including:
 * - FAI query and search
 * - FAI listing and browsing
 * - FAI inspection execution
 *
 * Route structure:
 * - Query: FAI search and query interface (default)
 * - List: FAI listing view
 * - Inspect: FAI inspection execution and data entry
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fai.component').then(m => m.FaiComponent),
    children: [
      {
        path: '',
        redirectTo: 'faiquery',
        pathMatch: 'full'
      },

      // FAI Query
      {
        path: 'faiquery',
        loadComponent: () => import('./faiQuery/faiQuery.component').then(m => m.FaiQueryComponent)
      },

      // FAI List
      {
        path: 'failist',
        loadComponent: () => import('./faiList/faiList.component').then(m => m.FaiListComponent)
      },

      // FAI Inspect
      {
        path: 'faiinspect',
        loadComponent: () => import('./faiInspect/faiInspect.component').then(m => m.FaiInspectComponent)
      }
    ]
  }
];

export const FaiRoute = applyUnsavedChangesGuard(routes);
