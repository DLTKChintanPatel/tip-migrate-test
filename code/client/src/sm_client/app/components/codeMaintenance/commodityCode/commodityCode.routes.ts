import { Routes } from '@angular/router';

export const CommodityCodeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import("./commodityCode.component").then(m => m.CommodityCode),
    children: [
      {
        path: "",
        redirectTo: "commoditycodequery",
        pathMatch: "full"
      },
      {
        path: "commoditycodequery",
        loadComponent: () => import("./commodityCodeQuery/commodityCodeQuery.component").then(m => m.CommodityCodeQuery)
      },
      {
        path: "commoditycodelist",
        loadComponent: () => import("./commodityCodeList/commodityCodeList.component").then(m => m.CommodityCodeList)
      },
      {
        path: "commoditycodeformview",
        loadComponent: () => import("./commodityCodeFormView/commodityCodeFormView.component").then(m => m.CommodityCodeFormView)
      },
      {
        path: "commoditycodeclausecoderelation",
        loadComponent: () => import("./commodityCodeClauseCodeRelation/commodityCodeClauseCodeRelation.component").then(m => m.CommodityCodeClauseCodeRelation)
      },
      {
        path: "commoditycodeloginidrelation",
        loadComponent: () => import("./commodityCodeLoginIdRelation/commodityCodeLoginIdRelation.component").then(m => m.CommodityCodeLoginIdRelation)
      }
    ]
  }
];
