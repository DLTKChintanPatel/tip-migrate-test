// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProgramCodeQuery } from './programCodeQuery.component';

export const programCodeQueryRoute: Route = {
  path: 'programcodequery',
  component: ProgramCodeQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.programcode.programcodequery"
UI-Router: url: "/programcodequery"
Angular Router: path: "programcodequery"
*/