// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CriteriaStatus } from './criteriaStatus.component';

export const criteriaStatusRoute: Route = {
  path: 'criteriastatus',
  component: CriteriaStatus,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.criteriastatus"
UI-Router: url: "/criteriastatus"
UI-Router: abstract: true
Angular Router: path: "criteriastatus" with children array
*/