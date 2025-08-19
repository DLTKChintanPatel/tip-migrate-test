// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ExportLicenseFormView } from './exportLicenseFormView.component';

export const exportLicenseFormViewRoute: Route = {
  path: 'exportlicenseformview',
  component: ExportLicenseFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.exportlicense.exportlicenseformview"
UI-Router: url: "/exportlicenseformview"
Angular Router: path: "exportlicenseformview"
*/