import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Asset Transaction Routes
 *
 * Routing for asset transaction management including:
 * - Transaction query and search
 * - Transaction grid view
 * - Transaction form view for create/edit
 *
 * Route structure:
 * - Query: Transaction search and query interface (default)
 * - Grid View: Transaction grid view
 * - Form View: Transaction creation and editing
 */
const routes: Routes = [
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

export const AssetTransactionRoute = applyUnsavedChangesGuard(routes);
