// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FailureModeList } from './failureModeList.component';

export const failureModeListRoute: Route = {
  path: 'failuremodelist',
  component: FailureModeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.failuremode.failuremodelist"
UI-Router: url: "/failuremodelist"
Angular Router: path: "failuremodelist"
*/