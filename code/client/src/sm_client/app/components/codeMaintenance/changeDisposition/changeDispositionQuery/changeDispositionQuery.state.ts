// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ChangeDispositionQuery } from './changeDispositionQuery.component';

export const changeDispositionQueryRoute: Route = {
  path: 'changedispositionquery',
  component: ChangeDispositionQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.changedisposition.changedispositionquery"
UI-Router: url: "/changedispositionquery"
Angular Router: path: "changedispositionquery"
*/