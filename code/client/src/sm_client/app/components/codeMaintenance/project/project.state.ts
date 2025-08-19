// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { Project } from './project.component';

export const projectRoute: Route = {
  path: 'project',
  component: Project,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.project"
UI-Router: url: "/project"
UI-Router: abstract: true
Angular Router: path: "project" with children array
*/