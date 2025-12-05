// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FederalSupplyClassificationList } from './federalSupplyClassificationList.component';

export const federalSupplyClassificationListRoute: Route = {
  path: 'federalsupplyclassificationlist',
  component: FederalSupplyClassificationList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.federalsupplyclassification.federalsupplyclassificationlist"
UI-Router: url: "/federalsupplyclassificationlist"
Angular Router: path: "federalsupplyclassificationlist"
*/