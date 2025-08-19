// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { Fracas } from './fracas.component';

export const fracasRoute: Route = {
  path: 'fracas',
  component: Fracas,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.fracas"
UI-Router: url: "/fracas"
UI-Router: abstract: true
Angular Router: path: "fracas" with children array
*/