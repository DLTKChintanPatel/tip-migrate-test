// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtTypeHistory } from './gtTypeHistory.component';

export const gtTypeHistoryRoute: Route = {
  path: 'gttypehistory',
  component: GtTypeHistory
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.gttype.gttypehistory"
UI-Router: url: "/gttypehistory"
Angular Router: path: "gttypehistory"
*/