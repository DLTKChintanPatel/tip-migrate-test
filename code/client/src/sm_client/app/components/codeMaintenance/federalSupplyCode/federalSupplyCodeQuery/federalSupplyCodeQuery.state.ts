// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FederalSupplyCodeQuery } from './federalSupplyCodeQuery.component';

export const federalSupplyCodeQueryRoute: Route = {
  path: 'federalsupplycodequery',
  component: FederalSupplyCodeQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.federalsupplycode.federalsupplycodequery"
UI-Router: url: "/federalsupplycodequery"
Angular Router: path: "federalsupplycodequery"
*/