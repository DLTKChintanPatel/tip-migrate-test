// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CommodityCode } from './commodityCode.component';

export const commodityCodeRoute: Route = {
  path: 'commoditycode',
  component: CommodityCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.commoditycode"
UI-Router: url: "/commoditycode"
UI-Router: abstract: true
Angular Router: path: "commoditycode" with children array
*/