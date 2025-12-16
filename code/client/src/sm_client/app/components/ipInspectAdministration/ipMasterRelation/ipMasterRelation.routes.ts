import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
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

export const ipMasterRelationRoute = applyUnsavedChangesGuard(routes);
