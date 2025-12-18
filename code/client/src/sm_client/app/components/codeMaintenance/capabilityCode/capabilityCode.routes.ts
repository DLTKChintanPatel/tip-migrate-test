import { Routes } from '@angular/router';

export const CapabilityCodeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./capabilityCode.component').then(m => m.CapabilityCode),
    children: [
      {
        path: '',
        redirectTo: 'capabilitycodequery',
        pathMatch: 'full'
      },
      {
        path: 'capabilitycodequery',
        loadComponent: () => import('./capabilityCodeQuery/capabilityCodeQuery.component').then(m => m.CapabilityCodeQuery)
      },
      {
        path: 'capabilitycodelist',
        loadComponent: () => import('./capabilityCodeList/capabilityCodeList.component').then(m => m.CapabilityCodeList)
      },
      {
        path: 'capabilitycodeformview',
        loadComponent: () => import('./capabilityCodeFormView/capabilityCodeFormView.component').then(m => m.CapabilityCodeFormView)
      }
    ]
  }
];
