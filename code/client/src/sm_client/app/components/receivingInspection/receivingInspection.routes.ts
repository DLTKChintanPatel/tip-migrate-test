import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./receivingInspection.component').then(m => m.ReceivingInspection),
    children: [
      {
        path: '',
        redirectTo: 'receivinginspectionlist',
        pathMatch: 'full'
      },
      {
        path: 'receivinginspectionlist',
        loadComponent: () => import('./receivingInspectionList/receivingInspectionList.component').then(m => m.ReceivingInspectionList)
      },
      {
        path: 'receivinginspectionidentification',
        loadComponent: () => import('./receivingInspectionIdentification/receivingInspectionIdentification.component').then(m => m.ReceivingInspectionIdentification)
      },
      {
        path: 'receivinginspectioncriteria',
        loadComponent: () => import('./receivingInspectionCriteria/receivingInspectionCriteria.component').then(m => m.ReceivingInspectionCriteria)
      },
      {
        path: 'traceableresult',
        loadComponent: () => import('./receivingInspectionResult/traceableResult/traceableResult.component').then(m => m.TraceableResult)
      },
      {
        path: 'nontraceableresult',
        loadComponent: () => import('./receivingInspectionResult/nonTraceableResult/nonTraceableResult.component').then(m => m.NonTraceableResult)
      }
    ]
  }
];

export const receivingInspectionRoute = applyUnsavedChangesGuard(routes);
