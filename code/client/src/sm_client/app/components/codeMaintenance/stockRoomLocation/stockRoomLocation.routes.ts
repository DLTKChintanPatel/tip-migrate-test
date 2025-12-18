import { Routes } from '@angular/router';

export const StockRoomLocationRoute: Routes = [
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
