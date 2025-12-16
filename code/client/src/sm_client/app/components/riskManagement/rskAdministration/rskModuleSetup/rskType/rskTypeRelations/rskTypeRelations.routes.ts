import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./rskTypeRelations.component').then(m => m.RskTypeRelationsComponent),
    children: [
      {
        path: '',
        redirectTo: 'rsktyperelapprovalgroup',
        pathMatch: 'full'
      },
      {
        path: 'rsktyperelapprovalgroup',
        loadComponent: () => import('./rskTypeRelApprovalGroup/rskTypeRelApprovalGroup.component').then(m => m.RskTypeRelApprovalGroup)
      },
      {
        path: 'rsktyperelcatype',
        loadComponent: () => import('./rskTypeRelCaType/rskTypeRelCaType.component').then(m => m.RskTypeRelCaType)
      },
      {
        path: 'rsktyperelpotentialareasofimpact',
        loadComponent: () => import('./rskTypeRelPotentialAreasOfImpact/rskTypeRelPotentialAreasOfImpact.component').then(m => m.RskTypeRelPotentialAreasOfImpact)
      },
      {
        path: 'rsktyperelprocessreport',
        loadComponent: () => import('./rskTypeRelProcessReport/rskTypeRelProcessReport.component').then(m => m.RskTypeRelProcessReport)
      }
    ]
  }
];

export const RskTypeRelationsRoute = applyUnsavedChangesGuard(routes);
