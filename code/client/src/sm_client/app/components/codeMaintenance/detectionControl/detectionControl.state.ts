// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DetectionControl } from './detectionControl.component';

export const detectionControlRoute: Route = {
  path: 'detectioncontrol',
  component: DetectionControl,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.detectioncontrol"
UI-Router: url: "/detectioncontrol"
UI-Router: abstract: true
Angular Router: path: "detectioncontrol" with children array
*/