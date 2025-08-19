// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProductSubgroup } from './productSubgroup.component';

export const productSubgroupRoute: Route = {
  path: 'productsubgroup',
  component: ProductSubgroup,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.productsubgroup"
UI-Router: url: "/productsubgroup"
UI-Router: abstract: true
Angular Router: path: "productsubgroup" with children array
*/