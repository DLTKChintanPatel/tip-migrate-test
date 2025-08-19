// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtEscalationQuery } from './gtEscalationQuery.component';

export const gtEscalationQueryRoute: Route = {
  path: 'gtescalationquery',
  component: GtEscalationQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.gtescalation.gtescalationquery"
UI-Router: url: "/gtescalationquery"
Angular Router: path: "gtescalationquery"
*/