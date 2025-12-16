import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * Consumable Transaction Routes
 *
 * Routing for consumable item transactions including:
 * - Out Transaction for consumable distribution
 * - In Transaction for consumable receiving
 *
 * Route structure:
 * - Out Transaction: Consumable distribution (default)
 * - In Transaction: Consumable receiving
 */
const routes: Routes = [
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

export const ConsumableTransactionRoute = applyUnsavedChangesGuard(routes);
