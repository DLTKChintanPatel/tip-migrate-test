// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const RecordLockRoute: Routes = [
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
