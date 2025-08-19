// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FederalSupplyCode } from './federalSupplyCode.component';

export const federalSupplyCodeRoute: Route = {
  path: 'federalsupplycode',
  component: FederalSupplyCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.federalsupplycode"
UI-Router: url: "/federalsupplycode"
UI-Router: abstract: true
Angular Router: path: "federalsupplycode" with children array
*/