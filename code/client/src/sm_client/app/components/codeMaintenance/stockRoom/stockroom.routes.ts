import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Stockroom Screen Routes (Tier 3)
 *
 * Defines routes for the Stockroom screen and its child views.
 * Colocated with the stockroom component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./stockroom.component').then(m => m.Stockroom),
    children: [
      {
        path: '',
        redirectTo: 'stockroomquery',
        pathMatch: 'full'
      },
      {
        path: 'stockroomquery',
        loadComponent: () => import('./stockroomQuery/stockroomQuery.component').then(m => m.StockroomQuery)
      },
      {
        path: 'stockroomlist',
        loadComponent: () => import('./stockroomList/stockroomList.component').then(m => m.StockroomList)
      },
      {
        path: 'stockroomformview',
        loadComponent: () => import('./stockroomFormView/stockroomFormView.component').then(m => m.StockroomFormView)
      }
    ]
  }
];

export const StockroomRoute = applyUnsavedChangesGuard(routes);
