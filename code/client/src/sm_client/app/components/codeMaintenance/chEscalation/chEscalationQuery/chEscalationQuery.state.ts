// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ChEscalationQuery } from './chEscalationQuery.component';

export const chEscalationQueryRoute: Route = {
  path: 'chescalationquery',
  component: ChEscalationQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.chescalation.chescalationquery"
UI-Router: url: "/chescalationquery"
Angular Router: path: "chescalationquery"
*/