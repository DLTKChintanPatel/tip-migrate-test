// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CostWorkTypeList } from './costWorkTypeList.component';

export const costWorkTypeListRoute: Route = {
  path: 'costworktypelist',
  component: CostWorkTypeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.costworktype.costworktypelist"
UI-Router: url: "/costworktypelist"
Angular Router: path: "costworktypelist"
*/