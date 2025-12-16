import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Stock Room Location Screen Routes (Tier 3)
 *
 * Defines routes for the Stock Room Location screen and its child views.
 * Colocated with the stockRoomLocation component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./stockRoomLocation.component').then(m => m.StockRoomLocation),
    children: [
      {
        path: '',
        redirectTo: 'stockroomlocationquery',
        pathMatch: 'full'
      },
      {
        path: 'stockroomlocationquery',
        loadComponent: () => import('./stockRoomLocationQuery/stockRoomLocationQuery.component').then(m => m.StockRoomLocationQuery)
      },
      {
        path: 'stockroomlocationlist',
        loadComponent: () => import('./stockRoomLocationList/stockRoomLocationList.component').then(m => m.StockRoomLocationList)
      },
      {
        path: 'stockroomlocationformview',
        loadComponent: () => import('./stockRoomLocationFormView/stockRoomLocationFormView.component').then(m => m.StockRoomLocationFormView)
      }
    ]
  }
];

export const StockRoomLocationRoute = applyUnsavedChangesGuard(routes);
