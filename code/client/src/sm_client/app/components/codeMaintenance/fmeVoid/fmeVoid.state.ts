// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FmeVoid } from './fmeVoid.component';

export const fmeVoidRoute: Route = {
  path: 'fmevoid',
  component: FmeVoid,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.fmevoid"
UI-Router: url: "/fmevoid"
UI-Router: abstract: true
Angular Router: path: "fmevoid" with children array
*/