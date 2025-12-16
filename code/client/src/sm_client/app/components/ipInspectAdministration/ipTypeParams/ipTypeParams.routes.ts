import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ipTypeParams.component').then(m => m.IpTypeParams),
    children: [
      {
        path: '',
        redirectTo: 'iptypeparamslist',
        pathMatch: 'full'
      },
      {
        path: 'iptypeparamslist',
        loadComponent: () => import('./ipTypeParamsList/ipTypeParamsList.component').then(m => m.IpTypeParamsList)
      },
      {
        path: 'iptypeparamsactivation',
        loadComponent: () => import('./ipTypeParamsActivation/ipTypeParamsActivation.component').then(m => m.IpTypeParamsActivation)
      },
      {
        path: 'iptypeparamscriteria',
        loadComponent: () => import('./ipTypeParamsCriteria/ipTypeParamsCriteria.component').then(m => m.IpTypeParamsCriteria)
      },
      {
        path: 'iptypeparamsdefault',
        loadComponent: () => import('./ipTypeParamsDefault/ipTypeParamsDefault.component').then(m => m.IpTypeParamsDefault)
      },
      {
        path: 'iptypeparamsintegration',
        loadComponent: () => import('./ipTypeParamsIntegration/ipTypeParamsIntegration.component').then(m => m.IpTypeParamsIntegration)
      },
      {
        path: 'iptypeparamsvalidation',
        loadComponent: () => import('./ipTypeParamsValidation/ipTypeParamsValidation.component').then(m => m.IpTypeParamsValidation)
      },
      {
        path: 'iptypeparamsreportsetup',
        loadComponent: () => import('./ipTypeParamsReportSetup/ipTypeParamsReportSetup.component').then(m => m.IpTypeParamsReportSetup)
      },
      {
        path: 'iptypeparamsuiconfig',
        loadComponent: () => import('./ipTypeParamsUiConfig/ipTypeParamsUiConfig.component').then(m => m.IpTypeParamsUiConfig),
        children: [
          {
            path: '',
            redirectTo: 'ipinspectidentuiconfigidentification',
            pathMatch: 'full'
          },
          {
            path: 'ipinspectidentuiconfigidentification',
            loadComponent: () => import('../../ipInspect/ipInspectIdent/ipInspectIdent.component').then(m => m.IpInspectIdent)
          },
          {
            path: 'ipinspectcreateuiuiconfigcreate',
            loadComponent: () => import('../../ipInspect/ipInspectCreateUi/ipInspectCreateUi.component').then(m => m.IpInspectCreateUi)
          }
        ]
      },
      {
        path: 'iptypeparamscomments',
        loadComponent: () => import('./ipTypeParamsComments/ipTypeParamsComments.component').then(m => m.IpTypeParamsComments)
      },
      {
        path: 'iptypeparamscodeusage',
        loadComponent: () => import('./ipTypeParamsCodeUsage/ipTypeParamsCodeUsage.component').then(m => m.IpTypeParamsCodeUsage)
      }
    ]
  }
];

export const ipTypeParamsRoute = applyUnsavedChangesGuard(routes);
