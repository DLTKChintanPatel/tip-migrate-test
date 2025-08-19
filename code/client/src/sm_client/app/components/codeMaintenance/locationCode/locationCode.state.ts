// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { LocationCode } from './locationCode.component';

export const locationCodeRoute: Route = {
  path: 'locationcode',
  component: LocationCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.locationcode"
UI-Router: url: "/locationcode"
UI-Router: abstract: true
Angular Router: path: "locationcode" with children array
*/