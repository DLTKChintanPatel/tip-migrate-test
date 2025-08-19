// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ManufacturerSite } from './manufacturerSite.component';

export const manufacturerSiteRoute: Route = {
  path: 'manufacturersite',
  component: ManufacturerSite,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.manufacturersite"
UI-Router: url: "/manufacturersite"
UI-Router: abstract: true
Angular Router: path: "manufacturersite" with children array
*/