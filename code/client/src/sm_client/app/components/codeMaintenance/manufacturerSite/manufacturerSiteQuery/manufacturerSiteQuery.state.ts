// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ManufacturerSiteQuery } from './manufacturerSiteQuery.component';

export const manufacturerSiteQueryRoute: Route = {
  path: 'manufacturersitequery',
  component: ManufacturerSiteQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.manufacturersite.manufacturersitequery"
UI-Router: url: "/manufacturersitequery"
Angular Router: path: "manufacturersitequery"
*/