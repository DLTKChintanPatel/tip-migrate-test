import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

/**
 * View Consumable Transactions Routes
 *
 * Routing for viewing consumable transaction history including:
 * - Transaction query and search
 * - Transaction listing and browsing
 * - Transaction form view for details
 *
 * Route structure:
 * - Query: Transaction search and query interface (default)
 * - List: Transaction listing view
 * - Form View: Transaction details view
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./viewConsumableTransactions.component').then(m => m.ViewConsumableTransactions),
    children: [
      {
        path: '',
        redirectTo: 'viewconsumabletransactionsquery',
        pathMatch: 'full'
      },

      // View Consumable Transactions Query
      {
        path: 'viewconsumabletransactionsquery',
        loadComponent: () => import('./viewConsumableTransactionsQuery/viewConsumableTransactionsQuery.component').then(m => m.ViewConsumableTransactionsQuery)
      },

      // View Consumable Transactions List
      {
        path: 'viewconsumabletransactionslist',
        loadComponent: () => import('./viewConsumableTransactionsList/viewConsumableTransactionsList.component').then(m => m.ViewConsumableTransactionsList)
      },

      // View Consumable Transactions Form View
      {
        path: 'viewconsumabletransactionsformview',
        loadComponent: () => import('./viewConsumableTransactionsFormView/viewConsumableTransactionsFormView.component').then(m => m.ViewConsumableTransactionsFormView)
      }
    ]
  }
];

export const ViewConsumableTransactionsRoute = applyUnsavedChangesGuard(routes);
