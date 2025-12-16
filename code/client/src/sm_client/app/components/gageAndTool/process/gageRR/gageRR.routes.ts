import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

/**
 * Gage R&R Routes
 *
 * Routing for gage repeatability and reproducibility analysis including:
 * - R&R query and search
 * - R&R listing
 * - R&R analysis with nested appraiser and summary views
 *
 * Route structure:
 * - Query: R&R search and query interface (default)
 * - List: R&R listing view
 * - Analysis: R&R analysis interface
 *   - Appraiser: Appraiser data entry (default)
 *   - Summary: Analysis summary and results
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./gageRR.component').then(m => m.GageRR),
    children: [
      {
        path: '',
        redirectTo: 'gagerrquery',
        pathMatch: 'full'
      },
      {
        path: 'gagerrquery',
        loadComponent: () => import('./gageRRQuery/gageRRQuery.component').then(m => m.GageRRQuery)
      },
      {
        path: 'gagerrlist',
        loadComponent: () => import('./gageRRList/gageRRList.component').then(m => m.GageRRList)
      },
      {
        path: 'gagerranalysis',
        loadComponent: () => import('./gageRRAnalysis/gageRRAnalysis.component').then(m => m.GageRRAnalysis),
        children: [
          {
            path: '',
            redirectTo: 'gagerrappraiser',
            pathMatch: 'full'
          },
          {
            path: 'gagerrappraiser',
            loadComponent: () => import('./gageRRAnalysis/gageRRAppraiser/gageRRAppraiser.component').then(m => m.GageRRAppraiser)
          },
          {
            path: 'gagerrsummary',
            loadComponent: () => import('./gageRRAnalysis/gageRRSummary/gageRRSummary.component').then(m => m.GageRRSummary)
          }
        ]
      }
    ]
  }
];

export const GageRRRoute = applyUnsavedChangesGuard(routes);
