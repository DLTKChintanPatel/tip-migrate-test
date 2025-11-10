// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const ipMainRoute: Routes = [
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
