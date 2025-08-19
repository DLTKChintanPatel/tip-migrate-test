// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CountryCode } from './countryCode.component';

export const countryCodeRoute: Route = {
  path: 'countrycode',
  component: CountryCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.countrycode"
UI-Router: url: "/countrycode"
UI-Router: abstract: true
Angular Router: path: "countrycode" with children array
*/