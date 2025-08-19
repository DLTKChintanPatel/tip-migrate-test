// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { PartGroup } from './partGroup.component';

export const partGroupRoute: Route = {
  path: 'partgroup',
  component: PartGroup,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.partgroup"
UI-Router: url: "/partgroup"
UI-Router: abstract: true
Angular Router: path: "partgroup" with children array
*/