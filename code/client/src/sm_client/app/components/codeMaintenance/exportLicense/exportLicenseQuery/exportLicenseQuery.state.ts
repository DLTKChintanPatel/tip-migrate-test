// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ExportLicenseQuery } from './exportLicenseQuery.component';

export const exportLicenseQueryRoute: Route = {
  path: 'exportlicensequery',
  component: ExportLicenseQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.exportlicense.exportlicensequery"
UI-Router: url: "/exportlicensequery"
Angular Router: path: "exportlicensequery"
*/