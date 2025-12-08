// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ProcedureCodeFormView } from './procedureCodeFormView.component';

export const procedureCodeFormViewRoute: Route = {
  path: 'procedurecodeformview',
  component: ProcedureCodeFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.procedurecode.procedurecodeformview"
UI-Router: url: "/procedurecodeformview"
Angular Router: path: "procedurecodeformview"
*/