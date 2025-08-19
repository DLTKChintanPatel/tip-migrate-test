// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CommodityCodeQuery } from './commodityCodeQuery.component';

export const commodityCodeQueryRoute: Route = {
  path: 'commoditycodequery',
  component: CommodityCodeQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.commoditycode.commoditycodequery"
UI-Router: url: "/commoditycodequery"
Angular Router: path: "commoditycodequery"
*/