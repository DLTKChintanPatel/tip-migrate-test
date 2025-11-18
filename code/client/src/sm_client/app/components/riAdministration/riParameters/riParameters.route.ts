// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const riParametersRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./riParameters.component').then(m => m.RiParameters),
    children: [
      {
        path: '',
        redirectTo: 'activation',
        pathMatch: 'full'
      },
      {
        path: 'activation',
        loadComponent: () => import('./activation/activation.component').then(m => m.Activation)
      },
      {
        path: 'codeusage',
        loadComponent: () => import('./codeusage/codeusage.component').then(m => m.Codeusage)
      },
      {
        path: 'comments',
        loadComponent: () => import('./comments/comments.component').then(m => m.Comments)
      },
      {
        path: 'criteria',
        loadComponent: () => import('./criteria/criteria.component').then(m => m.Criteria)
      },
      {
        path: 'default',
        loadComponent: () => import('./default/default.component').then(m => m.Default)
      },
      {
        path: 'integration',
        loadComponent: () => import('./integration/integration.component').then(m => m.Integration)
      },
      {
        path: 'reportsetup',
        loadComponent: () => import('./reportSetup/reportSetup.component').then(m => m.ReportSetup)
      },
      {
        path: 'revisionhistory',
        loadComponent: () => import('./revisionHistory/revisionHistory.component').then(m => m.RevisionHistory)
      },
      {
        path: 'sampling',
        loadComponent: () => import('./sampling/sampling.component').then(m => m.Sampling),
        children: [
          {
            path: '',
            redirectTo: 'general',
            pathMatch: 'full'
          },
          {
            path: 'general',
            loadComponent: () => import('./sampling/general/general.component').then(m => m.General)
          },
          {
            path: 'automaticsampling',
            loadComponent: () => import('./sampling/automaticSampling/automaticSampling.component').then(m => m.AutomaticSampling)
          }
        ]
      },
      {
        path: 'skiplot',
        loadComponent: () => import('./skipLot/skipLot.component').then(m => m.SkipLot)
      },
      {
        path: 'validation',
        loadComponent: () => import('./validation/validation.component').then(m => m.Validation)
      },
      {
        path: 'uiconfiguration',
        loadComponent: () => import('./uiConfiguration/uiConfiguration.component').then(m => m.UiConfiguration),
        children: [
          {
            path: '',
            redirectTo: 'identification',
            pathMatch: 'full'
          },
          {
            path: 'identification',
            loadComponent: () => import('src/sm_client/app/components/receivingInspection/receivingInspectionIdentification/receivingInspectionIdentification.component').then(m => m.ReceivingInspectionIdentification)
          },
          {
            path: 'nontraceableresult',
            loadComponent: () => import('src/sm_client/app/components/receivingInspection/receivingInspectionResult/nonTraceableResult/nonTraceableResult.component').then(m => m.NonTraceableResult)
          },
          {
            path: 'traceableresult',
            loadComponent: () => import('src/sm_client/app/components/receivingInspection/receivingInspectionResult/traceableResult/traceableResult.component').then(m => m.TraceableResult)
          }
        ]
      }
    ]
  }
];
