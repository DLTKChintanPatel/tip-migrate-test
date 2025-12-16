import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./caReports.component').then(m => m.CaReports),
    children: [
      {
        path: '',
        redirectTo: 'careportsactionpending',
        pathMatch: 'full'
      },
      {
        path: 'careportsactionpending',
        loadComponent: () => import('./caReportsActionPending/caReportsActionPending.component').then(m => m.CaReportsActionPending)
      },
      {
        path: 'careportsaging',
        loadComponent: () => import('./caReportsAging/caReportsAging.component').then(m => m.CaReportsAging)
      },
      {
        path: 'careportshistory',
        loadComponent: () => import('./caReportsHistory/caReportsHistory.component').then(m => m.CaReportsHistory)
      },
      {
        path: 'careportslateletter',
        loadComponent: () => import('./caReportsLateLetter/caReportsLateLetter.component').then(m => m.CaReportsLateLetter)
      },
      {
        path: 'careportslisting',
        loadComponent: () => import('./caReportsListing/caReportsListing.component').then(m => m.CaReportsListing)
      },
      {
        path: 'careportspareto',
        loadComponent: () => import('./caReportsPareto/caReportsPareto.component').then(m => m.CaReportsPareto)
      },
      {
        path: 'careportstoamrelation',
        loadComponent: () => import('./caReportsToAmRelation/caReportsToAmRelation.component').then(m => m.CaReportsToAmRelation)
      },
      {
        path: 'careportstochrelation',
        loadComponent: () => import('./caReportsToChRelation/caReportsToChRelation.component').then(m => m.CaReportsToChRelation)
      },
      {
        path: 'careportstoncrelation',
        loadComponent: () => import('./caReportsToNcRelation/caReportsToNcRelation.component').then(m => m.CaReportsToNcRelation)
      },
      {
        path: 'caresponsepending',
        loadComponent: () => import('./caReportsCaResponsePending/caResponsePending.component').then(m => m.CaResponsePending)
      }
    ]
  }
];

export const CaReportsRoute = applyUnsavedChangesGuard(routes);
