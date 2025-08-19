// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProductGroup } from './productGroup.component';

export const productGroupRoute: Route = {
  path: 'productgroup',
  component: ProductGroup,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.productgroup"
UI-Router: url: "/productgroup"
UI-Router: abstract: true
Angular Router: path: "productgroup" with children array
*/
