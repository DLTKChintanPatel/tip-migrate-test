import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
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

export const riSkipLotGeneralRoute = applyUnsavedChangesGuard(routes);
