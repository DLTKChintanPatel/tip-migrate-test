// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProgramToNotificationRelationComponent } from './programToNotificationRelation.component';

export const programToNotificationRelationRoute: Route = {
  path: 'programtonotificationrelation',
  component: ProgramToNotificationRelationComponent,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.programtonotificationrelation"
UI-Router: url: "/programtonotificationrelation"
UI-Router: abstract: true
Angular Router: path: "programtonotificationrelation" with children array
*/