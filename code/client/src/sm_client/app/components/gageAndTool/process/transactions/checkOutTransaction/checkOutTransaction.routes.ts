import { Routes } from '@angular/router';

export const CheckOutTransactionRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./checkOutTransaction.component').then(m => m.CheckOutTransactionComponent),
    children: [
      {
        path: '',
        redirectTo: 'outbyemployee',
        pathMatch: 'full'
      },
      {
        path: 'outbyemployee',
        loadComponent: () => import('./outByEmployee/outByEmployee.component').then(m => m.OutByEmployeeComponent)
      },
      {
        path: 'outtocustomer',
        loadComponent: () => import('./outToCustomer/outToCustomer.component').then(m => m.OutToCustomerComponent)
      },
      {
        path: 'outtosupplier',
        loadComponent: () => import('./outToSupplier/outToSupplier.component').then(m => m.OutToSupplierComponent)
      },
      {
        path: 'outtotransfer',
        loadComponent: () => import('./outToTransfer/outToTransfer.component').then(m => m.OutToTransferComponent)
      }
    ]
  }
];
