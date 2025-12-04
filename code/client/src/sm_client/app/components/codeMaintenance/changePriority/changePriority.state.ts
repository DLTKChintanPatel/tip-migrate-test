// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ChangePriority } from './changePriority.component';

export const changePriorityRoute: Route = {
  path: 'changepriority',
  component: ChangePriority,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.changepriority"
UI-Router: url: "/changepriority"
UI-Router: abstract: true
Angular Router: path: "changepriority" with children array
*/