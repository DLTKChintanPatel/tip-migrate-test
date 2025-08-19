// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CostWorkType } from './costWorkType.component';

export const costWorkTypeRoute: Route = {
  path: 'costworktype',
  component: CostWorkType,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.costworktype"
UI-Router: url: "/costworktype"
UI-Router: abstract: true
Angular Router: path: "costworktype" with children array
*/