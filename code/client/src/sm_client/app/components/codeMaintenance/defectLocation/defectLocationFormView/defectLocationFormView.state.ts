// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DefectLocationFormView } from './defectLocationFormView.component';

export const defectLocationFormViewRoute: Route = {
  path: 'defectlocationformview',
  component: DefectLocationFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.defectlocation.defectlocationformview"
UI-Router: url: "/defectlocationformview"
Angular Router: path: "defectlocationformview"
*/