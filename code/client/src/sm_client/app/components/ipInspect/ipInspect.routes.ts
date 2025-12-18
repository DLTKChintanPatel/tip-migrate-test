import { Routes } from '@angular/router';

export const IpInspectRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./ipInspect.component').then(m => m.IpInspectComponent),
    children: [
      // IP Inspect Ident
      {
        path: 'ipinspectident',
        loadComponent: () => import('./ipInspectIdent/ipInspectIdent.component').then(m => m.IpInspectIdent)
      },

      // IP Inspect List
      {
        path: 'ipinspectlist',
        loadComponent: () => import('./ipInspectList/ipInspectList.component').then(m => m.IpInspectListComponent)
      },

      // IP Inspect Result
      {
        path: 'ipinspectresult',
        loadComponent: () => import('./ipInspectResult/ipInspectResult.component').then(m => m.IpInspectResultComponent)
      },

      // IP Inspect Inspect
      {
        path: 'ipinspectinspect',
        loadComponent: () => import('./ipInspectInspect/ipInspectInspect.component').then(m => m.IpInspectInspect)
      },

      // IP Inspect Create UI
      {
        path: 'ipinspectcreateui',
        loadComponent: () => import('./ipInspectCreateUi/ipInspectCreateUi.component').then(m => m.IpInspectCreateUi)
      },

      // IP Type List
      {
        path: 'iptypelist',
        loadComponent: () => import('./ipTypeList/ipTypeList.component').then(m => m.IpTypeList)
      }
    ]
  }
];
