// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ChEscalationFormView } from './chEscalationFormView.component';

export const chEscalationFormViewRoute: Route = {
  path: 'chescalationformview',
  component: ChEscalationFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.chescalation.chescalationformview"
UI-Router: url: "/chescalationformview"
Angular Router: path: "chescalationformview"
*/