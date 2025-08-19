// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CommodityCodeList } from './commodityCodeList.component';

export const commodityCodeListRoute: Route = {
  path: 'commoditycodelist',
  component: CommodityCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.commoditycode.commoditycodelist"
UI-Router: url: "/commoditycodelist"
Angular Router: path: "commoditycodelist"
*/