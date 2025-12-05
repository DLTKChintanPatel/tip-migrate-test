// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtPMSchedule } from './gtPMSchedule.component';

export const gtPMScheduleRoute: Route = {
  path: 'gtpmschedule',
  component: GtPMSchedule
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.gtpmschedule"
UI-Router: url: "/gtpmschedule"
Angular Router: path: "gtpmschedule"
*/