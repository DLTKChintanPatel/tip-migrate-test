// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FailureModeQuery } from './failureModeQuery.component';

export const failureModeQueryRoute: Route = {
  path: 'failuremodequery',
  component: FailureModeQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.failuremode.failuremodequery"
UI-Router: url: "/failuremodequery"
Angular Router: path: "failuremodequery"
*/