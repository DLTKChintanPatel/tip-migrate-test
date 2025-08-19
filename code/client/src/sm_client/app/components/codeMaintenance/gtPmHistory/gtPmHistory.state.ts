// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtPmHistory } from './gtPmHistory.component';

export const gtPmHistoryRoute: Route = {
  path: 'gtpmhistory',
  component: GtPmHistory
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.gtpmhistory"
UI-Router: url: "/gtpmhistory"
Angular Router: path: "gtpmhistory"
*/