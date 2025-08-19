// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtMasterComponent } from './gtMaster.component';

export const gtMasterRoute: Route = {
  path: 'gtmaster',
  component: GtMasterComponent,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.gtmaster"
UI-Router: url: "/gtmaster"
UI-Router: abstract: true
Angular Router: path: "gtmaster" with children array
*/