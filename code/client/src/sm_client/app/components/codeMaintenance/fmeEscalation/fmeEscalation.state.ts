// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FmeEscalation } from './fmeEscalation.component';

export const fmeEscalationRoute: Route = {
  path: 'fmeescalation',
  component: FmeEscalation,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.fmeescalation"
UI-Router: url: "/fmeescalation"
UI-Router: abstract: true
Angular Router: path: "fmeescalation" with children array
*/