// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FindingCodeList } from './findingCodeList.component';

export const findingCodeListRoute: Route = {
  path: 'findingcodelist',
  component: FindingCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.findingcode.findingcodelist"
UI-Router: url: "/findingcodelist"
Angular Router: path: "findingcodelist"
*/