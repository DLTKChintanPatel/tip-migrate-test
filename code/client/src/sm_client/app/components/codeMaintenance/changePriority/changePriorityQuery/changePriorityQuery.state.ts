// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ChangePriorityQuery } from './changePriorityQuery.component';

export const changePriorityQueryRoute: Route = {
  path: 'changepriorityquery',
  component: ChangePriorityQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.changepriority.changepriorityquery"
UI-Router: url: "/changepriorityquery"
Angular Router: path: "changepriorityquery"
*/