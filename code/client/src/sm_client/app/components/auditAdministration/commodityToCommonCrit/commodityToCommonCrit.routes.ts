import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./amCommodityToCommonRelation.component").then(m => m.CommodityToCommonRelation),
    children: [
      {
        path: "",
        redirectTo: "amcommodityquery",
        pathMatch: "full"
      },
      {
        path: "amcommodityquery",
        loadComponent: () => import("./amCommodityQuery/amCommodityQuery.component").then(m => m.AmCommodityQuery)
      },
      {
        path: "amcommoditycodelist",
        loadComponent: () => import("./amCommodityCodeList/amCommodityCodeList.component").then(m => m.AmCommodityCodeList)
      },
      {
        path: "amcommoditytocommoncrit",
        loadComponent: () => import("./amCommodityToCommonCrit/amCommodityToCommonCrit.component").then(m => m.AmCommodityToCommonCrit)
      }
    ]
  }
];

export const CommodityToCommonCritRoute = applyUnsavedChangesGuard(routes);
