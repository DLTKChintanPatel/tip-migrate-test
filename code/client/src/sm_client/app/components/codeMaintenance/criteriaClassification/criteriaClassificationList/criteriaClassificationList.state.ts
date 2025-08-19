// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CriteriaClassificationList } from './criteriaClassificationList.component';

export const criteriaClassificationListRoute: Route = {
  path: 'criteriaclassificationlist',
  component: CriteriaClassificationList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.criteriaclassification.criteriaclassificationlist"
UI-Router: url: "/criteriaclassificationlist"
Angular Router: path: "criteriaclassificationlist"
*/