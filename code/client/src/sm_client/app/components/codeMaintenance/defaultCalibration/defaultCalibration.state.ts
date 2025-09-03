// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DefaultCalibration } from './defaultCalibration.component';

export const defaultCalibrationRoute: Route = {
  path: 'defaultcalibration',
  component: DefaultCalibration;
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.defaultcalibration"
UI-Router: url: "/defaultcalibration"
UI-Router: abstract: true
Angular Router: path: "defaultcalibration" with children array
*/