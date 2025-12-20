import { Routes } from '@angular/router';

export const QualitativeIndicatorRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./qualitativeIndicator.component').then(m => m.QualitativeIndicator),
    children: [
      {
        path: '',
        redirectTo: 'qualitativeindicatorquery',
        pathMatch: 'full'
      },
      {
        path: 'qualitativeindicatorquery',
        loadComponent: () => import('./qualitativeIndicatorQuery/qualitativeIndicatorQuery.component').then(m => m.QualitativeIndicatorQuery)
      },
      {
        path: 'qualitativeindicatorlist',
        loadComponent: () => import('./qualitativeIndicatorList/qualitativeIndicatorList.component').then(m => m.QualitativeIndicatorList)
      },
      {
        path: 'qualitativeindicatorformview',
        loadComponent: () => import('./qualitativeIndicatorFormView/qualitativeIndicatorFormView.component').then(m => m.QualitativeIndicatorFormView)
      }
    ]
  }
];
