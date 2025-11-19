// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const partGroupToCommonCritRoute: Routes = [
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
