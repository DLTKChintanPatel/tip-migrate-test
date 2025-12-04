// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CommonCalibrationListComponent } from './commonCalibrationList.component';

export const commonCalibrationListRoute: Route = {
  path: 'commoncalibrationlist',
  component: CommonCalibrationListComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.commoncalibration.commoncalibrationlist"
UI-Router: url: "/commoncalibrationlist"
Angular Router: path: "commoncalibrationlist"
*/