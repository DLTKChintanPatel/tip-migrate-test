// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FmeEscalationQuery } from './fmeEscalationQuery.component';

export const fmeEscalationQueryRoute: Route = {
  path: 'fmeescalationquery',
  component: FmeEscalationQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.fmeescalation.fmeescalationquery"
UI-Router: url: "/fmeescalationquery"
Angular Router: path: "fmeescalationquery"
*/