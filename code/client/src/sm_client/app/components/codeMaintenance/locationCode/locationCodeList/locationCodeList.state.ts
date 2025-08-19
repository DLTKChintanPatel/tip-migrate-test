// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { LocationCodeList } from './locationCodeList.component';

export const locationCodeListRoute: Route = {
  path: 'locationcodelist',
  component: LocationCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.locationcode.locationcodelist"
UI-Router: url: "/locationcodelist"
Angular Router: path: "locationcodelist"
*/