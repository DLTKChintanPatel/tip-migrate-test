// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const traceableElementTransactionsRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./traceableElementTransactions.component').then(m => m.TraceableElementTransactions),
    children: [
      {
        path: '',
        redirectTo: 'traceableelementtransactionsquery',
        pathMatch: 'full'
      },
      {
        path: 'traceableelementtransactionsquery',
        loadComponent: () => import('./traceableElementTransactionsQuery/traceableElementTransactionsQuery.component').then(m => m.TraceableElementTransactionsQuery)
      },
      {
        path: 'traceableelementtransactionslist',
        loadComponent: () => import('./traceableElementTransactionsList/traceableElementTransactionsList.component').then(m => m.TraceableElementTransactionsList)
      },
      {
        path: 'traceableelementtransactionsformview',
        loadComponent: () => import('./traceableElementTransactionsFormView/traceableElementTransactionsFormView.component').then(m => m.TraceableElementTransactionsFormView)
      }
    ]
  }
];
