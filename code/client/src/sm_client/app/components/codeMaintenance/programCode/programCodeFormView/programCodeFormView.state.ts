// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProgramCodeFormView } from './programCodeFormView.component';

export const programCodeFormViewRoute: Route = {
  path: 'programcodeformview',
  component: ProgramCodeFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.programcode.programcodeformview"
UI-Router: url: "/programcodeformview"
Angular Router: path: "programcodeformview"
*/