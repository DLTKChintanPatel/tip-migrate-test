// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { InspectionLevel } from './inspectionLevel.component';

export const inspectionLevelRoute: Route = {
  path: 'inspectionlevel',
  component: InspectionLevel,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.inspectionlevel"
UI-Router: url: "/inspectionlevel"
UI-Router: abstract: true
Angular Router: path: "inspectionlevel" with children array
*/