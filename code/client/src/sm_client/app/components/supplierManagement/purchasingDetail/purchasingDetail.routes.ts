import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./purchasingDetail.component').then(m => m.PurchasingDetail),
    children: [
      {
        path: '',
        redirectTo: 'querybuild',
        pathMatch: 'full'
      },
      {
        path: 'querybuild',
        loadComponent: () => import('./queryBuild/queryBuild.component').then(m => m.QueryBuild)
      },
      {
        path: 'gridview',
        loadComponent: () => import('./gridView/gridView.component').then(m => m.GridView)
      },
      {
        path: 'poline',
        loadComponent: () => import('./poLine/poLine.component').then(m => m.PoLine)
      },
      {
        path: 'receipts',
        loadComponent: () => import('./receipts/receipts.component').then(m => m.Receipts)
      },
      {
        path: 'shipments',
        loadComponent: () => import('./shipments/shipments.component').then(m => m.Shipments)
      }
    ]
  }
];

export const purchasingDetailRoute = applyUnsavedChangesGuard(routes);
