import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./riPartGroupToCommonRelation.component').then(m => m.PartGroupToCommonRelation),
    children: [
      {
        path: '',
        redirectTo: 'ripartgroupquery',
        pathMatch: 'full'
      },
      {
        path: 'ripartgroupquery',
        loadComponent: () => import('./riPartGroupQuery/riPartGroupQuery.component').then(m => m.RiPartGroupQuery)
      },
      {
        path: 'ripartgrouplist',
        loadComponent: () => import('./riPartGroupList/riPartGroupList.component').then(m => m.RiPartGroupList)
      },
      {
        path: 'ripartgrouptocommoncrit',
        loadComponent: () => import('./riPartGroupToCommonCrit/riPartGroupToCommonCrit.component').then(m => m.RiPartGroupToCommonCrit)
      }
    ]
  }
];

export const partGroupToCommonCritRoute = applyUnsavedChangesGuard(routes);
