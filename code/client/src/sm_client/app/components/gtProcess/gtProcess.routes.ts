import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./gtProcess.component').then(m => m.GtProcess),
    children: [
      {
        path: '',
        redirectTo: 'gtprocesslist',
        pathMatch: 'full'
      },
      {
        path: 'gtprocesslist',
        loadComponent: () => import('./gtProcessList/gtProcessList.component').then(m => m.GtProcessListComponent)
      },
      {
        path: 'gtprocessident',
        loadComponent: () => import('./gtProcessIdent/gtProcessIdent.component').then(m => m.GtProcessIdent)
      },
      {
        path: 'gtprocesstoolcriteria',
        loadComponent: () => import('./gtProcessToolCriteria/gtProcessToolCriteria.component').then(m => m.GtProcessToolCriteria)
      },
      {
        path: 'gtprocesspmresult',
        loadComponent: () => import('./gtProcessPmResult/gtProcessPmResult.component').then(m => m.GtProcessPmResult)
      },
      {
        path: 'gtprocesscaliresults',
        loadComponent: () => import('./gtResults/gtProcessCaliResults/gtProcessCaliResults.component').then(m => m.GtProcessCaliResultsComponent)
      },
      {
        path: 'gtprocesspmresults',
        loadComponent: () => import('./gtResults/gtProcessPmResults/gtProcessPmResults.component').then(m => m.GtProcessPmResultsComponent)
      }
    ]
  }
];

export const gtProcessRoute = applyUnsavedChangesGuard(routes);