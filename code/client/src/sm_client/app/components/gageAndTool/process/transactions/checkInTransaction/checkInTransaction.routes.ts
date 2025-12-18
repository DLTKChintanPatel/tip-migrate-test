import { Routes } from '@angular/router';

export const CheckInTransactionRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./checkInTransaction.component').then(m => m.CheckInTransactionComponent),
    children: [
      {
        path: '',
        redirectTo: 'transferinbyemployee',
        pathMatch: 'full'
      },
      {
        path: 'transferinbyemployee',
        loadComponent: () => import('./byEmployee/byEmployee.component').then(m => m.CheckInTransactionByEmployeeComponent)
      },
      {
        path: 'transferinfromsupplier',
        loadComponent: () => import('./fromSupplier/fromSupplier.component').then(m => m.CheckInTransactionFromSupplierComponent)
      },
      {
        path: 'transferinfromcustomer',
        loadComponent: () => import('./fromCustomer/fromCustomer.component').then(m => m.CheckInTransactionFromCustomerComponent)
      },
      {
        path: 'transactionintransferin',
        loadComponent: () => import('./transferIn/transferIn.component').then(m => m.CheckInTransactionTransferInComponent)
      }
    ]
  }
];
