// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CostWorkTypeQuery } from './costWorkTypeQuery.component';

export const costWorkTypeQueryRoute: Route = {
  path: 'costworktypequery',
  component: CostWorkTypeQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.costworktype.costworktypequery"
UI-Router: url: "/costworktypequery"
Angular Router: path: "costworktypequery"
*/