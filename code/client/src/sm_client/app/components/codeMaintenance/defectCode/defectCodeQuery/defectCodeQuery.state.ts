// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DefectCodeQuery } from './defectCodeQuery.component';

export const defectCodeQueryRoute: Route = {
  path: 'defectcodequery',
  component: DefectCodeQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.defectcode.defectcodequery"
UI-Router: url: "/defectcodequery"
Angular Router: path: "defectcodequery"
*/