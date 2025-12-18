import { Routes } from '@angular/router';

export const StockroomRoute: Routes = [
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
