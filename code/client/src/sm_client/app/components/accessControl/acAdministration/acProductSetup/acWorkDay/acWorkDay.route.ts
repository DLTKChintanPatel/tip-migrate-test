import { Routes } from '@angular/router';

export const AcWorkDayRoute: Routes = [
  {
    path: 'acworkday',
    loadComponent: () => import('./acWorkDay.component').then(m => m.AcWorkDay),
    children: [
      {
        path: '',
        redirectTo: 'acworkdaylist',
        pathMatch: 'full'
      },
      {
        path: 'acworkdaylist',
        loadComponent: () => import('./acWorkDayList/acWorkDayList.component').then(m => m.AcWorkDayList)
      },
      {
        path: 'acworkdayformview',
        loadComponent: () => import('./acWorkDayFormView/acWorkDayFormView.component').then(m => m.AcWorkDayFormView)
      }
    ]
  }
];
