// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FactoryCode } from './factoryCode.component';

export const factoryCodeRoute: Route = {
  path: 'factorycode',
  component: FactoryCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.factorycode"
UI-Router: url: "/factorycode"
UI-Router: abstract: true
Angular Router: path: "factorycode" with children array
*/