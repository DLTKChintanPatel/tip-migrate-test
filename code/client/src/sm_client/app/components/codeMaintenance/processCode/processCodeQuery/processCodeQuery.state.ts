// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProcessCodeQuery } from './processCodeQuery.component';

export const processCodeQueryRoute: Route = {
  path: 'processcodequery',
  component: ProcessCodeQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.processcode.processcodequery"
UI-Router: url: "/processcodequery"
Angular Router: path: "processcodequery"
*/