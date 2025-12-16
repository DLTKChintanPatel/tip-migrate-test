import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Procedure Code Screen Routes (Tier 3)
 *
 * Defines routes for the Procedure Code screen and its child views.
 * Colocated with the procedureCode component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./procedureCode.component').then(m => m.ProcedureCode),
    children: [
      {
        path: '',
        redirectTo: 'procedurecodequery',
        pathMatch: 'full'
      },
      {
        path: 'procedurecodequery',
        loadComponent: () => import('./procedureCodeQuery/procedureCodeQuery.component').then(m => m.ProcedureCodeQuery)
      },
      {
        path: 'procedurecodelist',
        loadComponent: () => import('./procedureCodeList/procedureCodeList.component').then(m => m.ProcedureCodeList)
      },
      {
        path: 'procedurecodeformview',
        loadComponent: () => import('./procedureCodeFormView/procedureCodeFormView.component').then(m => m.ProcedureCodeFormView)
      }
    ]
  }
];

export const ProcedureCodeRoute = applyUnsavedChangesGuard(routes);
