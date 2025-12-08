// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FederalSupplyCodeList } from './federalSupplyCodeList.component';

export const federalSupplyCodeListRoute: Route = {
  path: 'federalsupplycodelist',
  component: FederalSupplyCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.federalsupplycode.federalsupplycodelist"
UI-Router: url: "/federalsupplycodelist"
Angular Router: path: "federalsupplycodelist"
*/