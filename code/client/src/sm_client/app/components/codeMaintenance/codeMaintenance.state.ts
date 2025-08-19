// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CodeMaintenanceComponent } from './codeMaintenance.component';

export const codeMaintenanceRoute: Route = {
  path: 'codemaintenance',
  component: CodeMaintenanceComponent,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance"
UI-Router: url: "/codemaintenance"
UI-Router: abstract: true
Angular Router: path: "codemaintenance" with children array
*/