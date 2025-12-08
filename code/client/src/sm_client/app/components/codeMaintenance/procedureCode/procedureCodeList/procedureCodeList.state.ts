// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProcedureCodeList } from './procedureCodeList.component';

export const procedureCodeListRoute: Route = {
  path: 'procedurecodelist',
  component: ProcedureCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.procedurecode.procedurecodelist"
UI-Router: url: "/procedurecodelist"
Angular Router: path: "procedurecodelist"
*/