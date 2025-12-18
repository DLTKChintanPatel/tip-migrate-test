import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./assetClassification.component').then(m => m.AssetClassification),
    children: [
      {
        path: '',
        redirectTo: 'assetclassificationquery',
        pathMatch: 'full'
      },
      {
        path: 'assetclassificationquery',
        loadComponent: () => import('./assetClassificationQuery/assetClassificationQuery.component').then(m => m.AssetClassificationQuery)
      },
      {
        path: 'assetclassificationlist',
        loadComponent: () => import('./assetClassificationList/assetClassificationList.component').then(m => m.AssetClassificationList)
      },
      {
        path: 'assetclassificationformview',
        loadComponent: () => import('./assetClassificationFormView/assetClassificationFormView.component').then(m => m.AssetClassificationFormView)
      }
    ]
  }
];

export const AssetClassificationRoute = applyUnsavedChangesGuard(routes);
