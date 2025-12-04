// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ChEscalation } from './chEscalation.component';

export const chEscalationRoute: Route = {
  path: 'chescalation',
  component: ChEscalation,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.chescalation"
UI-Router: url: "/chescalation"
UI-Router: abstract: true
Angular Router: path: "chescalation" with children array
*/