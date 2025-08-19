// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CommonCalibrationComponent } from './commonCalibration.component';

export const commonCalibrationRoute: Route = {
  path: 'commoncalibration',
  component: CommonCalibrationComponent,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.commoncalibration"
UI-Router: url: "/commoncalibration"
UI-Router: abstract: true
Angular Router: path: "commoncalibration" with children array
*/