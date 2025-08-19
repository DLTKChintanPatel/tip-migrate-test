// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ComplaintCode } from './complaintCode.component';

export const complaintCodeRoute: Route = {
  path: 'complaintcode',
  component: ComplaintCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.complaintcode"
UI-Router: url: "/complaintcode"
UI-Router: abstract: true
Angular Router: path: "complaintcode" with children array
*/