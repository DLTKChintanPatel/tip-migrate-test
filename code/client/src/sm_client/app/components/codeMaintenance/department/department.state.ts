// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { Department } from './department.component';

export const departmentRoute: Route = {
  path: 'department',
  component: Department,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.department"
UI-Router: url: "/department"
UI-Router: abstract: true
Angular Router: path: "department" with children array
*/