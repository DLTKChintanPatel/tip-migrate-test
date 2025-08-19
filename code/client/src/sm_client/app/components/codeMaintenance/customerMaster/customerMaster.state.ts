// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CustomerMaster } from './customerMaster.component';

export const customerMasterRoute: Route = {
  path: 'customermaster',
  component: CustomerMaster,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.customermaster"
UI-Router: url: "/customermaster"
UI-Router: abstract: true
Angular Router: path: "customermaster" with children array
*/