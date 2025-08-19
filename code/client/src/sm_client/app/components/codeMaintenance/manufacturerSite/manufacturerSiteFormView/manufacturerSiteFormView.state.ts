// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ManufacturerSiteFormView } from './manufacturerSiteFormView.component';

export const manufacturerSiteFormViewRoute: Route = {
  path: 'manufacturersiteformview',
  component: ManufacturerSiteFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.manufacturersite.manufacturersiteformview"
UI-Router: url: "/manufacturersiteformview"
Angular Router: path: "manufacturersiteformview"
*/