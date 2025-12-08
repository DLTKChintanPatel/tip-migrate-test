// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FmeVoidQuery } from './fmeVoidQuery.component';

export const fmeVoidQueryRoute: Route = {
  path: 'fmevoidquery',
  component: FmeVoidQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.fmevoid.fmevoidquery"
UI-Router: url: "/fmevoidquery"
Angular Router: path: "fmevoidquery"
*/