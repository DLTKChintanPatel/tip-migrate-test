// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { IntervalType } from './intervalType.component';

export const intervalTypeRoute: Route = {
  path: 'intervaltype',
  component: IntervalType,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.intervaltype"
UI-Router: url: "/intervaltype"
UI-Router: abstract: true
Angular Router: path: "intervaltype" with children array
*/