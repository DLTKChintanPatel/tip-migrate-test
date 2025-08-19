// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProductSubgroupList } from './productSubgroupList.component';

export const productSubgroupListRoute: Route = {
  path: 'productsubgrouplist',
  component: ProductSubgroupList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.productsubgroup.productsubgrouplist"
UI-Router: url: "/productsubgrouplist"
Angular Router: path: "productsubgrouplist"
*/