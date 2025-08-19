// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ChangeDisposition } from './changeDisposition.component';

export const changeDispositionRoute: Route = {
  path: 'changedisposition',
  component: ChangeDisposition,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.changedisposition"
UI-Router: url: "/changedisposition"
UI-Router: abstract: true
Angular Router: path: "changedisposition" with children array
*/
