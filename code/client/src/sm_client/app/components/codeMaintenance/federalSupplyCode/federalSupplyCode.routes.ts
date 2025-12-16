import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Federal Supply Code Screen Routes (Tier 3)
 *
 * Defines routes for the Federal Supply Code screen and its child views.
 * Colocated with the federalSupplyCode component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./federalSupplyCode.component').then(m => m.FederalSupplyCode),
    children: [
      {
        path: '',
        redirectTo: 'federalsupplycodequery',
        pathMatch: 'full'
      },
      {
        path: 'federalsupplycodequery',
        loadComponent: () => import('./federalSupplyCodeQuery/federalSupplyCodeQuery.component').then(m => m.FederalSupplyCodeQuery)
      },
      {
        path: 'federalsupplycodelist',
        loadComponent: () => import('./federalSupplyCodeList/federalSupplyCodeList.component').then(m => m.FederalSupplyCodeList)
      },
      {
        path: 'federalsupplycodeformview',
        loadComponent: () => import('./federalSupplyCodeFormView/federalSupplyCodeFormView.component').then(m => m.FederalSupplyCodeFormView)
      }
    ]
  }
];

export const FederalSupplyCodeRoute = applyUnsavedChangesGuard(routes);
