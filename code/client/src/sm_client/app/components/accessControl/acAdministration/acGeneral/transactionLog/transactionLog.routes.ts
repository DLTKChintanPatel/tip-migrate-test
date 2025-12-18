import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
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

export const TransactionLogRoute = applyUnsavedChangesGuard(routes);
