import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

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
