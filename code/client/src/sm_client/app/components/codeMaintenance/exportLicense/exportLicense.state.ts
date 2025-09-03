// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ExportLicense } from './exportLicense.component';

export const exportLicenseRoute: Route = {
  path: 'exportlicense',
  component: ExportLicense;
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.exportlicense"
UI-Router: url: "/exportlicense"
UI-Router: abstract: true
Angular Router: path: "exportlicense" with children array
*/