// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DispositionCode } from './dispositionCode.component';

export const dispositionCodeRoute: Route = {
  path: 'dispositioncode',
  component: DispositionCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.dispositioncode"
UI-Router: url: "/dispositioncode"
UI-Router: abstract: true
Angular Router: path: "dispositioncode" with children array
*/