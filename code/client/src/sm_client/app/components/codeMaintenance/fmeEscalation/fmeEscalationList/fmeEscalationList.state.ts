// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FmeEscalationList } from './fmeEscalationList.component';

export const fmeEscalationListRoute: Route = {
  path: 'fmeescalationlist',
  component: FmeEscalationList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.fmeescalation.fmeescalationlist"
UI-Router: url: "/fmeescalationlist"
Angular Router: path: "fmeescalationlist"
*/