// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CriteriaStatusList } from './criteriaStatusList.component';

export const criteriaStatusListRoute: Route = {
  path: 'criteriastatuslist',
  component: CriteriaStatusList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.criteriastatus.criteriastatuslist"
UI-Router: url: "/criteriastatuslist"
Angular Router: path: "criteriastatuslist"
*/