// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProcedureCode } from './procedureCode.component';

export const procedureCodeRoute: Route = {
  path: 'procedurecode',
  component: ProcedureCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.procedurecode"
UI-Router: url: "/procedurecode"
UI-Router: abstract: true
Angular Router: path: "procedurecode" with children array
*/