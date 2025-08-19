// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmEscalation } from './dmEscalation.component';

export const dmEscalationRoute: Route = {
  path: 'dmescalation',
  component: DmEscalation,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmescalation"
UI-Router: url: "/dmescalation"
UI-Router: abstract: true
Angular Router: path: "dmescalation" with children array
*/