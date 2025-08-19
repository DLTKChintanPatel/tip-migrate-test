// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { MdTaskCode } from './mdTaskCode.component';

export const mdTaskCodeRoute: Route = {
  path: 'mdtaskcode',
  component: MdTaskCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.mdtaskcode"
UI-Router: url: "/mdtaskcode"
UI-Router: abstract: true
Angular Router: path: "mdtaskcode" with children array
*/