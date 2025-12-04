// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CustomerTypeQuery } from './customerTypeQuery.component';

export const customerTypeQueryRoute: Route = {
  path: 'customertypequery',
  component: CustomerTypeQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.customertype.customertypequery"
UI-Router: url: "/customertypequery"
Angular Router: path: "customertypequery"
*/