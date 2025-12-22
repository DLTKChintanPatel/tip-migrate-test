import { Routes } from '@angular/router';

export const AssetTransactionRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./assetTransaction.component').then(m => m.AssetTransactionComponent),
    children: [
      {
        path: '',
        redirectTo: 'assettransactionquery',
        pathMatch: 'full'
      },
      {
        path: 'assettransactionquery',
        loadComponent: () => import('./assetTransactionQuery/assetTransactionQuery.component').then(m => m.AssetTransactionQueryComponent)
      },
      {
        path: 'assettransactiongridview',
        loadComponent: () => import('./assetTransactionGridview/assetTransactionGridview.component').then(m => m.AssetTransactionGridviewComponent)
      },
      {
        path: 'assettransactionformview',
        loadComponent: () => import('./assetTransactionFormView/assetTransactionFormView.component').then(m => m.AssetTransactionFormViewComponent)
      }
    ]
  }
];
