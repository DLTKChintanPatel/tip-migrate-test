// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DefectLocation } from './defectLocation.component';

export const defectLocationRoute: Route = {
  path: 'defectlocation',
  component: DefectLocation,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.defectlocation"
UI-Router: url: "/defectlocation"
UI-Router: abstract: true
Angular Router: path: "defectlocation" with children array
*/