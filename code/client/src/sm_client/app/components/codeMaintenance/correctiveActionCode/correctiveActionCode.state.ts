// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CorrectiveActionCode } from './correctiveActionCode.component';

export const correctiveActionCodeRoute: Route = {
  path: 'correctiveactioncode',
  component: CorrectiveActionCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.correctiveactioncode"
UI-Router: url: "/correctiveactioncode"
UI-Router: abstract: true
Angular Router: path: "correctiveactioncode" with children array
*/