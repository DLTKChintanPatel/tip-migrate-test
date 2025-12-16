import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';
import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./snParams.component').then(m => m.SnParams),
    children: [
      {
        path: '',
        redirectTo: 'snparamshistlist',
        pathMatch: 'full'
      },
      {
        path: 'snparamshistlist',
        loadComponent: () => import('./snParamsHistList/snParamsHistList.component').then(m => m.SnParamsHistList)
      },
      {
        path: 'snparamsvalidation',
        loadComponent: () => import('./snParamsValidation/snParamsValidation.component').then(m => m.SnParamsValidation)
      },
      {
        path: 'snparamscodeusage',
        loadComponent: () => import('./snParamsCodeUsage/snParamsCodeUsage.component').then(m => m.SnParamsCodeUsage)
      },
      {
        path: 'snparamstraceableconfig',
        loadComponent: () => import('./snParamsTraceableConfig/snParamsTraceableConfig.component').then(m => m.SnParamsTraceableConfig),
        children: [
          {
            path: '',
            redirectTo: 'snparamstraceableconfig',
            pathMatch: 'full'
          },
          {
            path: 'snparamstraceableconfig',
            loadComponent: () => import('./snParamsTraceableConfig/snParamsTraceableConfigDetails/snParamsTraceableConfigDetails.component').then(m => m.SnParamsTraceableConfigDetails)
          },
          {
            path: 'snparamstraceableconfigreport',
            loadComponent: () => import('./snParamsTraceableConfig/snParamsTraceableConfigReport/snParamsTraceableConfigReport.component').then(m => m.SnParamsTraceableConfigReport)
          }
        ]
      },
      {
        path: 'snparamsdeviceappr',
        loadComponent: () => import('./snParamsDeviceAppr/snParamsDeviceAppr.component').then(m => m.SnParamsDeviceAppr)
      },
      {
        path: 'snparamstestinspection',
        loadComponent: () => import('./snParamsTestInspection/snParamsTestInspection.component').then(m => m.SnParamsTestInspection)
      },
      {
        path: 'snparamsoperationroutes',
        loadComponent: () => import('./snParamsOperationRoutes/snParamsOperationRoutes.component').then(m => m.SnParamsOperationRoutes)
      },
      {
        path: 'snparamsuiconfig',
        loadComponent: () => import('./snParamsUiConfig/uiConfiguration.component').then(m => m.UiConfiguration),
        children: [
          {
            path: '',
            redirectTo: 'tcdetail',
            pathMatch: 'full'
          },
          {
            path: 'tcdetail',
            loadComponent: () => import('../../../traceableConfiguration/tcDetail/tcDetail.component').then(m => m.TcDetail)
          }
        ]
      },
      {
        path: 'snparamscomments',
        loadComponent: () => import('./snParamsComments/snParamsComments.component').then(m => m.SnParamsComments)
      }
    ]
  }
];

export const SnParamsRoute = applyUnsavedChangesGuard(routes);
