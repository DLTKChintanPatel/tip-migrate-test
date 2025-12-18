import { Routes } from '@angular/router';

export const ProcedureCodeRoute: Routes = [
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
