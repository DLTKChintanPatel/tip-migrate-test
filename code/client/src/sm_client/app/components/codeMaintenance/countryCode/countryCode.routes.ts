import { Routes } from '@angular/router';

export const CountryCodeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./countryCode.component').then(m => m.CountryCode),
    children: [
      {
        path: '',
        redirectTo: 'countrycodequery',
        pathMatch: 'full'
      },
      {
        path: 'countrycodequery',
        loadComponent: () => import('./countryCodeQuery/countryCodeQuery.component').then(m => m.CountryCodeQuery)
      },
      {
        path: 'countrycodelist',
        loadComponent: () => import('./countryCodeList/countryCodeList.component').then(m => m.CountryCodeList)
      },
      {
        path: 'countrycodeformview',
        loadComponent: () => import('./countryCodeFormView/countryCodeFormView.component').then(m => m.CountryCodeFormView)
      }
    ]
  }
];
