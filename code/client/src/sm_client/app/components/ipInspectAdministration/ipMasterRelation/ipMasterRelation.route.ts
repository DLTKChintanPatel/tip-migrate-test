// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const ipMasterRelationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./ipMasterRelation.component').then(m => m.IpMasterRelation),
    children: [
      {
        path: '',
        redirectTo: 'ipmasterrelationquery',
        pathMatch: 'full'
      },
      {
        path: 'ipmasterrelationquery',
        loadComponent: () => import('./ipMasterRelationQuery/ipMasterRelationQuery.component').then(m => m.IpMasterRelationQuery)
      },
      {
        path: 'ipmasterrelationlist',
        loadComponent: () => import('./ipMasterRelationList/ipMasterRelationList.component').then(m => m.IpMasterRelationList)
      },
      {
        path: 'ipmasterrelationsampling',
        loadComponent: () => import('./ipMasterRelationSampling/ipMasterRelationSampling.component').then(m => m.IpMasterRelationSampling)
      }
    ]
  }
];
