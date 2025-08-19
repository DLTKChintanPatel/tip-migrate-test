// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CorrectiveActionCodeList } from './correctiveActionCodeList.component';

export const correctiveActionCodeListRoute: Route = {
  path: 'correctiveactioncodelist',
  component: CorrectiveActionCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.correctiveactioncode.correctiveactioncodelist"
UI-Router: url: "/correctiveactioncodelist"
Angular Router: path: "correctiveactioncodelist"
*/