// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { EnvironmentList } from './environmentList.component';

export const environmentListRoute: Route = {
  path: 'environmentlist',
  component: EnvironmentList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.environment.environmentlist"
UI-Router: url: "/environmentlist"
Angular Router: path: "environmentlist"
*/