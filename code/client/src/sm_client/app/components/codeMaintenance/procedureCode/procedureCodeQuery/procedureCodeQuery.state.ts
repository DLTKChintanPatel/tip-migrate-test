// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProcedureCodeQuery } from './procedureCodeQuery.component';

export const procedureCodeQueryRoute: Route = {
  path: 'procedurecodequery',
  component: ProcedureCodeQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.procedurecode.procedurecodequery"
UI-Router: url: "/procedurecodequery"
Angular Router: path: "procedurecodequery"
*/