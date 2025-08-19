// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmTypeUiConfig } from './dmTypeUiConfig.component';

export const dmTypeUiConfigRoute: Route = {
  path: 'dmtype/dmtypeuiconfig',
  component: DmTypeUiConfig,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmtype.dmtypeuiconfig"
UI-Router: url: "/dmtype/dmtypeuiconfig"
UI-Router: abstract: true
Angular Router: path: "dmtype/dmtypeuiconfig" with children array
*/