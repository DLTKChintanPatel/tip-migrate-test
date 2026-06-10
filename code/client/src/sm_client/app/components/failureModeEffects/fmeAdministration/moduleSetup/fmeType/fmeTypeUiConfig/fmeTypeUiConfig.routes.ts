import { Routes } from '@angular/router';

export const FmeTypeUiConfigRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./fmeTypeUiConfig.component').then(m => m.FmeTypeUiConfigComponent),
    children: [
      {
        path: '',
        redirectTo: 'fmeidentification',
        pathMatch: 'full'
      },
      {
        path: 'fmeidentification',
        loadComponent: () => import('../../../../fmeIdentification/fmeIdentification.component').then(m => m.FmeIdentificationComponent)
      },
      {
        path: 'fmeprocessing',
        loadComponent: () => import('../../../../fmeProcessing/fmeProcessing.component').then(m => m.FmeProcessingComponent)
      },
      {
        path: 'fmeclosure',
        loadComponent: () => import('../../../../fmeClosure/fmeClosure.component').then(m => m.FmeClosureComponent)
      }
    ]
  }
];
