// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CustomerTypeList } from './customerTypeList.component';

export const customerTypeListRoute: Route = {
  path: 'customertypelist',
  component: CustomerTypeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.customertype.customertypelist"
UI-Router: url: "/customertypelist"
Angular Router: path: "customertypelist"
*/