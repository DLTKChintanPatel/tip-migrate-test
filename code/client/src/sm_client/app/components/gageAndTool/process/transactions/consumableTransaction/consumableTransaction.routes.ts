import { Routes } from '@angular/router';

export const ConsumableTransactionRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./consumableTransaction.component').then(m => m.ConsumableTransaction),
    children: [
      {
        path: '',
        redirectTo: 'outtransaction',
        pathMatch: 'full'
      },
      {
        path: 'outtransaction',
        loadComponent: () => import('./outTransaction/outTransaction.component').then(m => m.OutTransaction)
      },
      {
        path: 'intransaction',
        loadComponent: () => import('./inTransaction/inTransaction.component').then(m => m.InTransaction)
      }
    ]
  }
];
