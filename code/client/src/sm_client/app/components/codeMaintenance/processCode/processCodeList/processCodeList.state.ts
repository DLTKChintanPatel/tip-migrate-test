// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProcessCodeList } from './processCodeList.component';

export const processCodeListRoute: Route = {
  path: 'processCodeList',
  component: ProcessCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.processcode.processcodelist"
UI-Router: url: "/processCodeList"
Angular Router: path: "processCodeList"
*/