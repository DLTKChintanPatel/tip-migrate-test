// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtType } from './gtType.component';

export const gtTypeRoute: Route = {
  path: 'gttype',
  component: GtType,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.gttype"
UI-Router: url: "/gttype"
UI-Router: abstract: true
Angular Router: path: "gttype" with children array
*/