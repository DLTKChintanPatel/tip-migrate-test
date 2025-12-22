import { Routes } from '@angular/router';

export const ViewConsumableTransactionsRoute: Routes = [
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
