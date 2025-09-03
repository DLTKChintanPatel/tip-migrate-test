// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProgramCode } from './programCode.component';

export const programCodeRoute: Route = {
  path: 'programcode',
  component: ProgramCode;
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.programcode"
UI-Router: url: "/programcode"
UI-Router: abstract: true
Angular Router: path: "programcode" with children array
*/