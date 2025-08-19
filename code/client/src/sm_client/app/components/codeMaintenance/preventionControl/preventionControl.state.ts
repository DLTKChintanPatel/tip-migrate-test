// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { PreventionControl } from './preventionControl.component';

export const preventionControlRoute: Route = {
  path: 'preventioncontrol',
  component: PreventionControl,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.preventioncontrol"
UI-Router: url: "/preventioncontrol"
UI-Router: abstract: true
Angular Router: path: "preventioncontrol" with children array
*/