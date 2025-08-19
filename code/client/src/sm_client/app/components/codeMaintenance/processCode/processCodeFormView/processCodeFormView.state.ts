// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProcessCodeFormView } from './processCodeFormView.component';

export const processCodeFormViewRoute: Route = {
  path: 'processcodeformview',
  component: ProcessCodeFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.processcode.processcodeformview"
UI-Router: url: "/processcodeformview"
Angular Router: path: "processcodeformview"
*/