// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProcedureToCommonRelation } from './procedureToCommonRelation.component';

export const procedureToCommonRelationRoute: Route = {
  path: 'proceduretocommonrelation',
  component: ProcedureToCommonRelation,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.proceduretocommonrelation"
UI-Router: url: "/proceduretocommonrelation"
UI-Router: abstract: true
Angular Router: path: "proceduretocommonrelation" with children array
*/