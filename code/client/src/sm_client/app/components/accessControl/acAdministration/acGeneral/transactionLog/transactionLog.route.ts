import { Routes } from '@angular/router';

export const TransactionLogRoute: Routes = [
  {
    path: 'transactionlog',
    loadComponent: () => import('./transactionLog.component').then(m => m.TransactionLog),
    children: [
      {
        path: '',
        redirectTo: 'transactionlogquery',
        pathMatch: 'full'
      },
      {
        path: 'transactionlogquery',
        loadComponent: () => import('./transactionLogQuery/transactionLogQuery.component').then(m => m.TransactionLogQuery)
      },
      {
        path: 'transactionloglist',
        loadComponent: () => import('./transactionLogList/transactionLogList.component').then(m => m.TransactionLogList)
      }
    ]
  }
];
