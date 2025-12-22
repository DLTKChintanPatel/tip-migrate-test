import { Routes } from '@angular/router';

export const IpCommodityToCommonRelationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./commodityToCommonRelation.component').then(m => m.CommodityToCommonRelation),
    children: [
      {
        path: '',
        redirectTo: 'commoditytocommonquery',
        pathMatch: 'full'
      },

      // Commodity to Common Query
      {
        path: 'commoditytocommonquery',
        loadComponent: () => import('./commodityToCommonRelationQuery/commodityToCommonRelationQuery.component').then(m => m.CommodityToCommonQuery)
      },

      // Commodity to Common List
      {
        path: 'commoditytocommonlist',
        loadComponent: () => import('./commodityToCommonRelationList/commodityToCommonRelationList.component').then(m => m.CommodityToCommonList)
      },

      // Commodity to Common Criteria
      {
        path: 'commoditytocommoncriteria',
        loadComponent: () => import('./commodityToCommonRelationFormView/commodityToCommonRelationFormView.component').then(m => m.CommodityToCommonCriteria)
      }
    ]
  }
];
