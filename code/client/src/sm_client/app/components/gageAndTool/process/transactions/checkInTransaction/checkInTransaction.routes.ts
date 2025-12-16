import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * GT Check In Transaction Routes
 *
 * Routing for gage & tool check-in transactions including:
 * - Transfer In By Employee: Check in from employee
 * - Transfer In From Supplier: Check in from supplier
 * - Transfer In From Customer: Check in from customer
 * - Transaction In Transfer In: Check in via transfer
 *
 * Route structure:
 * - Transfer In By Employee: Employee check-in (default)
 * - Transfer In From Supplier: Supplier check-in
 * - Transfer In From Customer: Customer check-in
 * - Transaction In Transfer In: Transfer check-in
 */
const routes: Routes = [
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

export const CheckInTransactionRoute = applyUnsavedChangesGuard(routes);
