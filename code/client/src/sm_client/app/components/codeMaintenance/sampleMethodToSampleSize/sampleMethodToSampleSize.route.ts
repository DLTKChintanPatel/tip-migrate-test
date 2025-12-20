import { Routes } from '@angular/router';

export const SampleMethodToSampleSizeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./sampleMethodToSampleSize.component').then(m => m.SampleMethodToSampleSize),
    children: [
      {
        path: '',
        redirectTo: 'samplemethodtosamplesizequery',
        pathMatch: 'full'
      },
      {
        path: 'samplemethodtosamplesizequery',
        loadComponent: () => import('./sampleMethodToSampleSizeQuery/sampleMethodToSampleSizeQuery.component').then(m => m.SampleMethodToSampleSizeQuery)
      },
      {
        path: 'samplemethodtosamplesizelist',
        loadComponent: () => import('./sampleMethodToSampleSizeList/sampleMethodToSampleSizeList.component').then(m => m.SampleMethodToSampleSizeList)
      },
      {
        path: 'samplemethodtosamplesizeformview',
        loadComponent: () => import('./sampleMethodToSampleSizeFormView/sampleMethodToSampleSizeFormView.component').then(m => m.SampleMethodToSampleSizeFormView)
      }
    ]
  }
];
