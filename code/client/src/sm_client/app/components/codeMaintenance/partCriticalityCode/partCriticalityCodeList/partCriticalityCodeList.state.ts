// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { PartCriticalityCodeList } from './partCriticalityCodeList.component';

export const partCriticalityCodeListRoute: Route = {
  path: 'partcriticalitycodelist',
  component: PartCriticalityCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.partcriticalitycode.partcriticalitycodelist"
UI-Router: url: "/partcriticalitycodelist"
Angular Router: path: "partcriticalitycodelist"
*/