// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DefectLocationQuery } from './defectLocationQuery.component';

export const defectLocationQueryRoute: Route = {
  path: 'defectlocationquery',
  component: DefectLocationQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.defectlocation.defectlocationquery"
UI-Router: url: "/defectlocationquery"
Angular Router: path: "defectlocationquery"
*/