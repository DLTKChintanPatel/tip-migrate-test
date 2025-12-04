// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FmeVoidList } from './fmeVoidList.component';

export const fmeVoidListRoute: Route = {
  path: 'fmevoidlist',
  component: FmeVoidList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.fmevoid.fmevoidlist"
UI-Router: url: "/fmevoidlist"
Angular Router: path: "fmevoidlist"
*/