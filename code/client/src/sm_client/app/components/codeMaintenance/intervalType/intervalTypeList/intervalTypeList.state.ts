// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { IntervalTypeList } from './intervalTypeList.component';

export const intervalTypeListRoute: Route = {
  path: 'intervaltypelist',
  component: IntervalTypeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.intervaltype.intervaltypelist"
UI-Router: url: "/intervaltypelist"
Angular Router: path: "intervaltypelist"
*/