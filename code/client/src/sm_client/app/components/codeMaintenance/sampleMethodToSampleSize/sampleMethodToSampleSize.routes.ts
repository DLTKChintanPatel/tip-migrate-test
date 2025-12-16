import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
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

export const SampleMethodToSampleSizeRoute = applyUnsavedChangesGuard(routes);
