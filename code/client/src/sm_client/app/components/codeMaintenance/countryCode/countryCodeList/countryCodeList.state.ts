// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CountryCodeList } from './countryCodeList.component';

export const countryCodeListRoute: Route = {
  path: 'countrycodelist',
  component: CountryCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.countrycode.countrycodelist"
UI-Router: url: "/countrycodelist"
Angular Router: path: "countrycodelist"
*/