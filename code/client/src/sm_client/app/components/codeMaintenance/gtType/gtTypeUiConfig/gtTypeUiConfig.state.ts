// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtTypeUiConfigComponent } from './gtTypeUiConfig.component';

export const gtTypeUiConfigRoute: Route = {
  path: 'gttypeuiconfig',
  component: GtTypeUiConfigComponent,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.gttype.gttypeuiconfig"
UI-Router: url: "/gttypeuiconfig"
UI-Router: abstract: true
Angular Router: path: "gttypeuiconfig" with children array
*/