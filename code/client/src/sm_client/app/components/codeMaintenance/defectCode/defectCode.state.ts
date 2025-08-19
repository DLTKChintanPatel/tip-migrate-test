// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DefectCode } from './defectCode.component';

export const defectCodeRoute: Route = {
  path: 'defectcode',
  component: DefectCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.defectcode"
UI-Router: url: "/defectcode"
UI-Router: abstract: true
Angular Router: path: "defectcode" with children array
*/