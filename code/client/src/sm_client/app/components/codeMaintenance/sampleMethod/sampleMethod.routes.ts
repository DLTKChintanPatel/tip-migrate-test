import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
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

export const SampleMethodRoute = applyUnsavedChangesGuard(routes);
