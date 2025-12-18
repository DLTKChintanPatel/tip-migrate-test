import { Routes } from '@angular/router';

export const SampleMethodRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./sampleMethod.component').then(m => m.SampleMethod),
    children: [
      {
        path: '',
        redirectTo: 'samplemethodlist',
        pathMatch: 'full'
      },
      {
        path: 'samplemethodlist',
        loadComponent: () => import('./sampleMethodList/sampleMethodList.component').then(m => m.SampleMethodList)
      },
      {
        path: 'samplemethodformview',
        loadComponent: () => import('./sampleMethodFormView/sampleMethodFormView.component').then(m => m.SampleMethodFormView)
      }
    ]
  }
];
