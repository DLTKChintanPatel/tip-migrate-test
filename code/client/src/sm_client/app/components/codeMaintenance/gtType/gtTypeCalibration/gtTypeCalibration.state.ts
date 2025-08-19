// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtTypeCalibration } from './gtTypeCalibration.component';

export const gtTypeCalibrationRoute: Route = {
  path: 'calibration',
  component: GtTypeCalibration
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.gttype.gttypecalibration"
UI-Router: url: "/calibration"
Angular Router: path: "calibration"
*/