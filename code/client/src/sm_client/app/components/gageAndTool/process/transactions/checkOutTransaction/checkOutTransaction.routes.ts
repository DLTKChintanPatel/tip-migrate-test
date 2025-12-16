import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * GT Check Out Transaction Routes
 *
 * Routing for gage & tool check-out transactions including:
 * - Out By Employee: Check out to employee
 * - Out To Customer: Check out to customer
 * - Out To Supplier: Check out to supplier
 * - Out To Transfer: Check out for transfer
 *
 * Route structure:
 * - Out By Employee: Employee check-out (default)
 * - Out To Customer: Customer check-out
 * - Out To Supplier: Supplier check-out
 * - Out To Transfer: Transfer check-out
 */
const routes: Routes = [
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

export const CheckOutTransactionRoute = applyUnsavedChangesGuard(routes);
