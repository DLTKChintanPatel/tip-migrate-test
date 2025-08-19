// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtEscalation } from './gtEscalation.component';

export const gtEscalationRoute: Route = {
  path: 'gtescalation',
  component: GtEscalation,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.gtescalation"
UI-Router: url: "/gtescalation"
UI-Router: abstract: true
Angular Router: path: "gtescalation" with children array
*/