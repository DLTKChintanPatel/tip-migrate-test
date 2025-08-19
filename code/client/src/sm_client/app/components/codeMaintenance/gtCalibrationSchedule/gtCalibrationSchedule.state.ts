// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtCalibrationSchedule } from './gtCalibrationSchedule.component';

export const gtCalibrationScheduleRoute: Route = {
  path: 'gtcalibrationschedule',
  component: GtCalibrationSchedule
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.gtcalibrationschedule"
UI-Router: url: "/gtcalibrationschedule"
Angular Router: path: "gtcalibrationschedule"
*/