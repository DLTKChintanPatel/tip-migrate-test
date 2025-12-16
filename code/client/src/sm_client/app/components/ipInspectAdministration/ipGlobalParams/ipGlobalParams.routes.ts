import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ipGlobalParams.component').then(m => m.IpGlobalParams),
    children: [
      {
        path: '',
        redirectTo: 'ipglobalparamshistory',
        pathMatch: 'full'
      },
      {
        path: 'ipglobalparamshistory',
        loadComponent: () => import('./ipGlobalParamsHistory/ipGlobalParamsHistory.component').then(m => m.IpGlobalParamsHistory)
      },
      {
        path: 'ipglobalparamsactivation',
        loadComponent: () => import('./ipGlobalParamsActivation/ipGlobalParamsActivation.component').then(m => m.IpGlobalParamsActivation)
      },
      {
        path: 'ipglobalparamsautosampling',
        loadComponent: () => import('./ipGlobalParamsAutoSampling/ipGlobalParamsAutoSampling.component').then(m => m.IpGlobalParamsAutoSampling)
      },
      {
        path: 'ipglobalparamsvalidation',
        loadComponent: () => import('./ipGlobalParamsValidation/ipGlobalParamsValidation.component').then(m => m.IpGlobalParamsValidation)
      },
      {
        path: 'ipglobalparamscriteria',
        loadComponent: () => import('./ipGlobalParamsCriteria/ipGlobalParamsCriteria.component').then(m => m.IpGlobalParamsCriteria)
      },
      {
        path: 'ipglobalparamsdefault',
        loadComponent: () => import('./ipGlobalParamsDefault/ipGlobalParamsDefault.component').then(m => m.IpGlobalParamsDefault)
      },
      {
        path: 'ipglobalparamscomments',
        loadComponent: () => import('./ipGlobalParamsComments/ipGlobalParamsComments.component').then(m => m.IpGlobalParamsComments)
      }
    ]
  }
];

export const ipGlobalParamsRoute = applyUnsavedChangesGuard(routes);
