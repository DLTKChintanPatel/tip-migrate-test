// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ExportClassification } from './exportClassification.component';

export const exportClassificationRoute: Route = {
  path: 'exportclassification',
  component: ExportClassification,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.exportclassification"
UI-Router: url: "/exportclassification"
UI-Router: abstract: true
Angular Router: path: "exportclassification" with children array
*/