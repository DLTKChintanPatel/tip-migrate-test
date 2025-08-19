// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmTypeHistory } from './dmTypeHistory.component';

export const dmTypeHistoryRoute: Route = {
  path: 'dmtypehistory',
  component: DmTypeHistory
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmtype.dmtypehistory"
UI-Router: url: "/dmtypehistory"
Angular Router: path: "dmtypehistory"
*/