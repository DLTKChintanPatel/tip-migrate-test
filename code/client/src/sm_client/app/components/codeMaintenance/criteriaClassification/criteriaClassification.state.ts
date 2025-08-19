// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CriteriaClassification } from './criteriaClassification.component';

export const criteriaClassificationRoute: Route = {
  path: 'criteriaclassification',
  component: CriteriaClassification,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.criteriaclassification"
UI-Router: url: "/criteriaclassification"
UI-Router: abstract: true
Angular Router: path: "criteriaclassification" with children array
*/