// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FindingCode } from './findingCode.component';

export const findingCodeRoute: Route = {
  path: 'findingcode',
  component: FindingCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.findingcode"
UI-Router: url: "/findingcode"
UI-Router: abstract: true
Angular Router: path: "findingcode" with children array
*/