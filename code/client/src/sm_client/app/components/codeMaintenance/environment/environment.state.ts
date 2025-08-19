// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { Environment } from './environment.component';

export const environmentRoute: Route = {
  path: 'environment',
  component: Environment,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.environment"
UI-Router: url: "/environment"
UI-Router: abstract: true
Angular Router: path: "environment" with children array
*/