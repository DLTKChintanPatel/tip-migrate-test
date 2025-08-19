// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { IntervalTypeQuery } from './intervalTypeQuery.component';

export const intervalTypeQueryRoute: Route = {
  path: 'intervaltypequery',
  component: IntervalTypeQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.intervaltype.intervaltypequery"
UI-Router: url: "/intervaltypequery"
Angular Router: path: "intervaltypequery"
*/