import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./potentialAreasOfImpact.component').then(m => m.PotentialAreasOfImpact),
    children: [
      {
        path: '',
        redirectTo: 'potentialareasofimpactquery',
        pathMatch: 'full'
      },
      {
        path: 'potentialareasofimpactquery',
        loadComponent: () => import('./potentialAreasOfImpactQuery/potentialAreasOfImpactQuery.component').then(m => m.PotentialAreasOfImpactQuery)
      },
      {
        path: 'potentialareasofimpactlist',
        loadComponent: () => import('./potentialAreasOfImpactList/potentialAreasOfImpactList.component').then(m => m.PotentialAreasOfImpactList)
      },
      {
        path: 'potentialareasofimpactformview',
        loadComponent: () => import('./potentialAreasOfImpactFormView/potentialAreasOfImpactFormView.component').then(m => m.PotentialAreasOfImpactFormView)
      }
    ]
  }
];

export const potentialAreasOfImpactRoute = applyUnsavedChangesGuard(routes);
