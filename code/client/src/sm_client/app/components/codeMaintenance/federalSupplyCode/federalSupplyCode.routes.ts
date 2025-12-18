import { Routes } from '@angular/router';

export const FederalSupplyCodeRoute: Routes = [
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
