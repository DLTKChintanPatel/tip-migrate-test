// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProductGroupQuery } from './productGroupQuery.component';

export const productGroupQueryRoute: Route = {
  path: 'productgroupquery',
  component: ProductGroupQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.productgroup.productgroupquery"
UI-Router: url: "/productgroupquery"
Angular Router: path: "productgroupquery"
*/