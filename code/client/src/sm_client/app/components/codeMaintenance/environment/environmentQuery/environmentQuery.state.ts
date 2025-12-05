// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { EnvironmentQuery } from './environmentQuery.component';

export const environmentQueryRoute: Route = {
  path: 'environmentquery',
  component: EnvironmentQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.environment.environmentquery"
UI-Router: url: "/environmentquery"
Angular Router: path: "environmentquery"
*/