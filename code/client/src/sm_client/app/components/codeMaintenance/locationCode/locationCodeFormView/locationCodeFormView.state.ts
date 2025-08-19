// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { LocationCodeFormView } from './locationCodeFormView.component';

export const locationCodeFormViewRoute: Route = {
  path: 'locationcodeformview',
  component: LocationCodeFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.locationcode.locationcodeformview"
UI-Router: url: "/locationcodeformview"
Angular Router: path: "locationcodeformview"
*/