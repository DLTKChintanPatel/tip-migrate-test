import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./federalSupplyClassification.component').then(m => m.FederalSupplyClassification),
    children: [
      {
        path: '',
        redirectTo: 'federalsupplyclassificationquery',
        pathMatch: 'full'
      },
      {
        path: 'federalsupplyclassificationquery',
        loadComponent: () => import('./federalSupplyClassificationQuery/federalSupplyClassificationQuery.component').then(m => m.FederalSupplyClassificationQuery)
      },
      {
        path: 'federalsupplyclassificationlist',
        loadComponent: () => import('./federalSupplyClassificationList/federalSupplyClassificationList.component').then(m => m.FederalSupplyClassificationList)
      },
      {
        path: 'federalsupplyclassificationformview',
        loadComponent: () => import('./federalSupplyClassificationFormView/federalSupplyClassificationFormView.component').then(m => m.FederalSupplyClassificationFormView)
      }
    ]
  }
];

export const FederalSupplyClassificationRoute = applyUnsavedChangesGuard(routes);
