// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const commodityToCommonCritRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./commodityToCommonCrit.component').then(m => m.CommodityToCommonCrit),
    children: [
      {
        path: '',
        redirectTo: 'ricommodityquery',
        pathMatch: 'full'
      },
      {
        path: 'ricommodityquery',
        loadComponent: () => import('./riCommodityQuery/riCommodityQuery.component').then(m => m.RiCommodityQuery)
      },
      {
        path: 'ricommoditycodelist',
        loadComponent: () => import('./riCommodityCodeList/riCommodityCodeList.component').then(m => m.RiCommodityCodeList)
      },
      {
        path: 'ricommoditytocommoncrit',
        loadComponent: () => import('./riCommodityToCommonCrit/riCommodityToCommonCrit.component').then(m => m.RiCommodityToCommonCrit)
      }
    ]
  }
];
