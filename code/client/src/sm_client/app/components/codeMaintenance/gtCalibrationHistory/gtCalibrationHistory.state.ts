// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtCalibrationHistory } from './gtCalibrationHistory.component';

export const gtCalibrationHistoryRoute: Route = {
  path: 'gtcalibrationhistory',
  component: GtCalibrationHistory
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.gtcalibrationhistory"
UI-Router: url: "/gtcalibrationhistory"
Angular Router: path: "gtcalibrationhistory"
*/