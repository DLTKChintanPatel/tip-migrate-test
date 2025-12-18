import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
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

export const AcWorkDayRoute = applyUnsavedChangesGuard(routes);
