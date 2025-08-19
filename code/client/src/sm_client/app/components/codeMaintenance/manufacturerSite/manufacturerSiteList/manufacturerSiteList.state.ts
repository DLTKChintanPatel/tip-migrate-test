// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ManufacturerSiteList } from './manufacturerSiteList.component';

export const manufacturerSiteListRoute: Route = {
  path: 'manufacturersitelist',
  component: ManufacturerSiteList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.manufacturersite.manufacturersitelist"
UI-Router: url: "/manufacturersitelist"
Angular Router: path: "manufacturersitelist"
*/