import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./recordLock.component').then(m => m.RecordLock),
    children: [
      {
        path: '',
        redirectTo: 'recordlockquery',
        pathMatch: 'full'
      },
      {
        path: 'recordlockquery',
        loadComponent: () => import('./recordLockQuery/recordLockQuery.component').then(m => m.RecordLockQuery)
      },
      {
        path: 'recordlocklist',
        loadComponent: () => import('./recordLockList/recordLockList.component').then(m => m.RecordLockList)
      },
      {
        path: 'recordlockformview',
        loadComponent: () => import('./recordLockFormView/recordLockFormView.component').then(m => m.RecordLockFormView)
      }
    ]
  }
];

export const RecordLockRoute = applyUnsavedChangesGuard(routes);
