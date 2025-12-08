// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ChangeDispositionList } from './changeDispositionList.component';

export const changeDispositionListRoute: Route = {
  path: 'changedispositionlist',
  component: ChangeDispositionList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.changedisposition.changedispositionlist"
UI-Router: url: "/changedispositionlist"
Angular Router: path: "changedispositionlist"
*/