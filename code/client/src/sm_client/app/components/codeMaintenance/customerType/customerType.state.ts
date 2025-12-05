// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CustomerType } from './customerType.component';

export const customerTypeRoute: Route = {
  path: 'customertype',
  component: CustomerType,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.customertype"
UI-Router: url: "/customertype"
UI-Router: abstract: true
Angular Router: path: "customertype" with children array
*/