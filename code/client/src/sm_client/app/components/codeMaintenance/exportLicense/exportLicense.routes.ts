import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./exportLicense.component').then(m => m.ExportLicense),
    children: [
      {
        path: '',
        redirectTo: 'exportlicensequery',
        pathMatch: 'full'
      },
      {
        path: 'exportlicensequery',
        loadComponent: () => import('./exportLicenseQuery/exportLicenseQuery.component').then(m => m.ExportLicenseQuery)
      },
      {
        path: 'exportlicenselist',
        loadComponent: () => import('./exportLicenseList/exportLicenseList.component').then(m => m.ExportLicenseList)
      },
      {
        path: 'exportlicenseformview',
        loadComponent: () => import('./exportLicenseFormView/exportLicenseFormView.component').then(m => m.ExportLicenseFormView)
      },
      {
        path: 'exportlicensepartnumberrel',
        loadComponent: () => import('./exportLicensePartNumberRel/exportLicensePartNumberRel.component').then(m => m.ExportLicensePartNumberRel)
      },
      {
        path: 'exportlicenseloginidrel',
        loadComponent: () => import('./exportLicenseLoginIdRel/exportLicenseLoginIdRel.component').then(m => m.ExportLicenseLoginIdRel)
      },
      {
        path: 'exportlicensecountrycoderel',
        loadComponent: () => import('./exportLicenseCountryCodeRel/exportLicenseCountryCodeRel.component').then(m => m.ExportLicenseCountryCodeRel)
      }
    ]
  }
];

export const ExportLicenseRoute = applyUnsavedChangesGuard(routes);
