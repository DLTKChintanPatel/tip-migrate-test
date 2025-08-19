// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ExportLicenseList } from './exportLicenseList.component';

export const exportLicenseListRoute: Route = {
  path: 'exportlicenselist',
  component: ExportLicenseList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.exportlicense.exportlicenselist"
UI-Router: url: "/exportlicenselist"
Angular Router: path: "exportlicenselist"
*/