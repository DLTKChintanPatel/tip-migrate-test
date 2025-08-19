// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ChEscalationList } from './chEscalationList.component';

export const chEscalationListRoute: Route = {
  path: 'chescalationlist',
  component: ChEscalationList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.chescalation.chescalationlist"
UI-Router: url: "/chescalationlist"
Angular Router: path: "chescalationlist"
*/