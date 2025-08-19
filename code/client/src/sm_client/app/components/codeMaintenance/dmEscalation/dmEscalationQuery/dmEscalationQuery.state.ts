// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmEscalationQuery } from './dmEscalationQuery.component';

export const dmEscalationQueryRoute: Route = {
  path: 'dmescalationquery',
  component: DmEscalationQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmescalation.dmescalationquery"
UI-Router: url: "/dmescalationquery"
Angular Router: path: "dmescalationquery"
*/