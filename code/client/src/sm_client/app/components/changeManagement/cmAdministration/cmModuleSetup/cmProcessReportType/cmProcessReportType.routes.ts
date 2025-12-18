import { Routes } from '@angular/router';

export const CmProcessReportTypeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./cmProcessReportType.component').then(m => m.CmProcessReportType),
    children: [
      {
        path: '',
        redirectTo: 'cmprocessreporttypelist',
        pathMatch: 'full'
      },

      // CM Process Report Type General
      {
        path: 'cmprocessreporttypegeneral',
        loadComponent: () => import('./cmProcessReportTypeGeneral/cmProcessReportTypeGeneral.component').then(m => m.CmProcessReportTypeGeneral)
      },

      // CM Process Report Type List
      {
        path: 'cmprocessreporttypelist',
        loadComponent: () => import('./cmProcessReportTypeList/cmProcessReportTypeList.component').then(m => m.CmProcessReportTypeList)
      },

      // CM Process Report Type Body and Closing
      {
        path: 'cmprocessreporttypebodyandclosing',
        loadComponent: () => import('./cmProcessReportTypeBodyAndClosing/cmProcessReportTypeBodyAndClosing.component').then(m => m.CmProcessReportTypeBodyAndClosing)
      },

      // CM Process Report Type Introduction
      {
        path: 'cmprocessreporttypeintroduction',
        loadComponent: () => import('./cmProcessReportTypeIntroduction/cmProcessReportTypeIntroduction.component').then(m => m.CmProcessReportTypeIntroduction)
      }
    ]
  }
];
