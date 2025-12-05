// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { IndustrialSecurityClassification } from './industrialSecurityClassification.component';

export const industrialSecurityClassificationRoute: Route = {
  path: 'industrialsecurityclassification',
  component: IndustrialSecurityClassification,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.industrialsecurityclassification"
UI-Router: url: "/industrialsecurityclassification"
UI-Router: abstract: true
Angular Router: path: "industrialsecurityclassification" with children array
*/