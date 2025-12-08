// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FederalSupplyClassification } from './federalSupplyClassification.component';

export const federalSupplyClassificationRoute: Route = {
  path: 'federalsupplyclassification',
  component: FederalSupplyClassification,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.federalsupplyclassification"
UI-Router: url: "/federalsupplyclassification"
UI-Router: abstract: true
Angular Router: path: "federalsupplyclassification" with children array
*/