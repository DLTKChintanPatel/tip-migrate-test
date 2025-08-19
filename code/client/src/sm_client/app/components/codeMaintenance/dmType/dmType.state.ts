// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmType } from './dmType.component';

export const dmTypeRoute: Route = {
  path: 'dmtype',
  component: DmType,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmtype"
UI-Router: url: "/dmtype"
UI-Router: abstract: true
Angular Router: path: "dmtype" with children array
*/