// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { PartGroupQuery } from './partGroupQuery.component';

export const partGroupQueryRoute: Route = {
  path: 'partgroupquery',
  component: PartGroupQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.partgroup.partgroupquery"
UI-Router: url: "/partgroupquery"
Angular Router: path: "partgroupquery"
*/