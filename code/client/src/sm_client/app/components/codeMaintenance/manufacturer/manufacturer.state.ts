// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { Manufacturer } from './manufacturer.component';

export const manufacturerRoute: Route = {
  path: 'manufacturer',
  component: Manufacturer,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.manufacturer"
UI-Router: url: "/manufacturer"
UI-Router: abstract: true
Angular Router: path: "manufacturer" with children array
*/