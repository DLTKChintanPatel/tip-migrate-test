import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ncReports.component').then(m => m.NcReports),
    children: [
      {
        path: '',
        redirectTo: 'ncdailyactivitylog',
        pathMatch: 'full'
      },
      {
        path: 'ncdailyactivitylog',
        loadComponent: () => import('./ncDailyActivityLog/ncDailyActivityLog.component').then(m => m.NcDailyActivityLog)
      },
      {
        path: 'ncreportsaging',
        loadComponent: () => import('./ncReportsAging/ncReportsAging.component').then(m => m.NcReportsAging)
      },
      {
        path: 'ncreportshistory',
        loadComponent: () => import('./ncReportsHistory/ncReportsHistory.component').then(m => m.NcReportsHistory)
      },
      {
        path: 'ncreportslisting',
        loadComponent: () => import('./ncReportsListing/ncReportsListing.component').then(m => m.NcReportsListing)
      },
      {
        path: 'ncreportspareto',
        loadComponent: () => import('./ncReportsPareto/ncReportsPareto.component').then(m => m.NcReportsPareto)
      },
      {
        path: 'ncnctocarelation',
        loadComponent: () => import('./ncNcToCaRelation/ncNcToCaRelation.component').then(m => m.NcNcToCaRelation)
      },
      {
        path: 'ncnctochrelation',
        loadComponent: () => import('./ncNcToChRelation/ncNcToChRelation.component').then(m => m.NcNcToChRelation)
      },
      {
        path: 'ncworkorderspecificrouter',
        loadComponent: () => import('./ncWorkOrderSpecificRouter/ncWorkOrderSpecificRouter.component').then(m => m.NcWorkOrderSpecificRouter)
      }
    ]
  }
];

export const ncReportsRoute = applyUnsavedChangesGuard(routes);
