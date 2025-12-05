// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { EnvironmentFormView } from './environmentFormView.component';

export const environmentFormViewRoute: Route = {
  path: 'environmentformview',
  component: EnvironmentFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.environment.environmentformview"
UI-Router: url: "/environmentformview"
Angular Router: path: "environmentformview"
*/