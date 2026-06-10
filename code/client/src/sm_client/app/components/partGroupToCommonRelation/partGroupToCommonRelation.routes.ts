import { Routes } from '@angular/router';

export const PartGroupToCommonRelationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./partGroupToCommonRelation.component').then(m => m.PartGroupToCommonRelation),
    children: [
      {
        path: '',
        redirectTo: 'partgrouptocommonquery',
        pathMatch: 'full'
      },

      // Part Group to Common Query
      {
        path: 'partgrouptocommonquery',
        loadComponent: () => import('./partGroupToCommonQuery/partGroupToCommonQuery.component').then(m => m.PartGroupToCommonQuery)
      },

      // Part Group to Common List
      {
        path: 'partgrouptocommonlist',
        loadComponent: () => import('./partGroupToCommonList/partGroupToCommonList.component').then(m => m.PartGroupToCommonList)
      },

      // Part Group to Common Criteria
      {
        path: 'partgrouptocommoncriteria',
        loadComponent: () => import('./partGroupToCommonCriteria/partGroupToCommonCriteria.component').then(m => m.PartGroupToCommonCriteria)
      }
    ]
  }
];
