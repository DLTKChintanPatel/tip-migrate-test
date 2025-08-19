// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DesignAuthority } from './designAuthority.component';

export const designAuthorityRoute: Route = {
  path: 'designauthority',
  component: DesignAuthority,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.designauthority"
UI-Router: url: "/designauthority"
UI-Router: abstract: true
Angular Router: path: "designauthority" with children array
*/