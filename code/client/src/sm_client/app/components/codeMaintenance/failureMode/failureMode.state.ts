// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FailureMode } from './failureMode.component';

export const failureModeRoute: Route = {
  path: 'failuremode',
  component: FailureMode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.failuremode"
UI-Router: url: "/failuremode"
UI-Router: abstract: true
Angular Router: path: "failuremode" with children array
*/