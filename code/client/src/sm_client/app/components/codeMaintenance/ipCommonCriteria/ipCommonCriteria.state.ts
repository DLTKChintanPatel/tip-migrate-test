// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { IpCommonCriteria } from './ipCommonCriteria.component';

export const ipCommonCriteriaRoute: Route = {
  path: 'ipcommoncriteria',
  component: IpCommonCriteria,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.ipcommoncriteria"
UI-Router: url: "/ipcommoncriteria"
UI-Router: abstract: true
Angular Router: path: "ipcommoncriteria" with children array
*/