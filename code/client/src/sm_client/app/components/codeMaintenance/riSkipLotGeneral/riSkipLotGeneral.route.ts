// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const riSkipLotGeneralRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./riSkipLotGeneral.component').then(m => m.RiSkipLotGeneral),
    children: [
      {
        path: '',
        redirectTo: 'riskiplotgeneralquery',
        pathMatch: 'full'
      },
      {
        path: 'riskiplotgeneralquery',
        loadComponent: () => import('./riSkipLotGeneralQuery/riSkipLotGeneralQuery.component').then(m => m.RiSkipLotGeneralQuery)
      },
      {
        path: 'riskiplotgenerallist',
        loadComponent: () => import('./riSkipLotGeneralList/riSkipLotGeneralList.component').then(m => m.RiSkipLotGeneralList)
      },
      {
        path: 'riskiplotgeneralformview',
        loadComponent: () => import('./riSkipLotGeneralFormView/riSkipLotGeneralFormView.component').then(m => m.RiSkipLotGeneralFormView)
      }
    ]
  }
];
