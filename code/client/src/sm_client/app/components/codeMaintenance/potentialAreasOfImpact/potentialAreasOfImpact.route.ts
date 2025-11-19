// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const potentialAreasOfImpactRoute: Routes = [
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
