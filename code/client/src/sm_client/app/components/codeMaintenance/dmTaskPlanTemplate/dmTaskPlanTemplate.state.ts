// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmTaskPlanTemplate } from './dmTaskPlanTemplate.component';

export const dmTaskPlanTemplateRoute: Route = {
  path: 'dmtaskplantemplate',
  component: DmTaskPlanTemplate,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmtaskplantemplate"
UI-Router: url: "/dmtaskplantemplate"
UI-Router: abstract: true
Angular Router: path: "dmtaskplantemplate" with children array
*/