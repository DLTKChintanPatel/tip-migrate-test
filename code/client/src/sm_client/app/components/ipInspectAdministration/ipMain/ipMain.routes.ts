import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ipMain.component').then(m => m.IpMainComponent),
    children: [
      {
        path: 'ipmainlist',
        loadComponent: () => import('./ipMainList/ipMainList.component').then(m => m.IpMainListComponent)
      },
      {
        path: 'ipmainident',
        loadComponent: () => import('./ipMainIdent/ipMainIdent.component').then(m => m.IpMainIdentComponent)
      },
      {
        path: 'ipmainserial',
        loadComponent: () => import('./ipMainSerial/ipMainSerial.component').then(m => m.IpMainSerialComponent)
      }
    ]
  }
];

export const ipMainRoute = applyUnsavedChangesGuard(routes);
