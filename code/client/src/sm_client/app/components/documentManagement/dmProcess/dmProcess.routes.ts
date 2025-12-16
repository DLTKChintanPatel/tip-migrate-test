import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./dmProcess.component').then(m => m.DmProcessComponent),
    children: [
      {
        path: '',
        redirectTo: 'dmlist',
        pathMatch: 'full'
      },
      {
        path: 'dmlist',
        loadComponent: () => import('./dmList/dmList.component').then(m => m.DmList)
      },
      {
        path: 'dmactionhistory',
        loadComponent: () => import('./dmActionHistory/dmActionHistory.component').then(m => m.DmActionHistory)
      },
      {
        path: 'dmapprovals',
        loadComponent: () => import('./dmApprovals/dmApprovals.component').then(m => m.DmApprovals)
      },
      {
        path: 'dmevaluation',
        loadChildren: () => import('./dmEvaluation/dmEvaluation.routes').then(m => m.dmEvaluationRoute)
      },
      {
        path: 'dmrelease',
        loadComponent: () => import('./dmRelease/dmRelease.component').then(m => m.DmRelease)
      },
      {
        path: 'dmreleaseddocument',
        loadComponent: () => import('./dmReleasedDocument/dmReleasedDocument.component').then(m => m.DmReleasedDocumentComponent)
      },
      {
        path: 'dmtaskplan',
        loadComponent: () => import('./dmTaskPlan/dmTaskPlan.component').then(m => m.DmTaskPlanComponent)
      },
      {
        path: 'dmwhereused',
        loadComponent: () => import('./dmWhereUsed/dmWhereUsed.component').then(m => m.DmWhereUsedComponent)
      }
    ]
  }
];

export const dmProcessRoute = applyUnsavedChangesGuard(routes);
