import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./uiConfig.component').then(m => m.RskTypeUiConfigComponent),
    children: [
      {
        path: '',
        redirectTo: 'rskidentification',
        pathMatch: 'full'
      },
      {
        path: 'rskidentification',
        loadComponent: () => import('src/sm_client/app/components/riskManagement/rskIdentification/rskIdentification.component').then(m => m.RskIdentificationComponent)
      },
      {
        path: 'rskprocessing',
        loadComponent: () => import('src/sm_client/app/components/riskManagement/rskProcessing/rskProcessing.component').then(m => m.RskProcessingComponent)
      },
      {
        path: 'rskclosure',
        loadComponent: () => import('src/sm_client/app/components/riskManagement/rskClosure/rskClosure.component').then(m => m.RskClosureComponent)
      }
    ]
  }
];

export const RskUiConfigRoute = applyUnsavedChangesGuard(routes);
