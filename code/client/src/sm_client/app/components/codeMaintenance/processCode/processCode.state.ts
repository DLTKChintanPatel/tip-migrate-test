// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProcessCode } from './processCode.component';

export const processCodeRoute: Route = {
  path: 'processcode',
  component: ProcessCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.processcode"
UI-Router: url: "/processcode"
UI-Router: abstract: true
Angular Router: path: "processcode" with children array
*/