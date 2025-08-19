// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { PartCriticalityCode } from './partCriticalityCode.component';

export const partCriticalityCodeRoute: Route = {
  path: 'partcriticalitycode',
  component: PartCriticalityCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.partcriticalitycode"
UI-Router: url: "/partcriticalitycode"
UI-Router: abstract: true
Angular Router: path: "partcriticalitycode" with children array
*/