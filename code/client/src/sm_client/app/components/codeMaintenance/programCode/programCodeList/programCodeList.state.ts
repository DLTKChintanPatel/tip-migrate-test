// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProgramCodeList } from './programCodeList.component';

export const programCodeListRoute: Route = {
  path: 'programcodelist',
  component: ProgramCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.programcode.programcodelist"
UI-Router: url: "/programcodelist"
Angular Router: path: "programcodelist"
*/