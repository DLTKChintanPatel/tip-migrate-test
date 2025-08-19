// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FracasFormView } from './fracasFormView.component';

export const fracasFormViewRoute: Route = {
  path: 'fracasformview',
  component: FracasFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.fracas.fracasformview"
UI-Router: url: "/fracasformview"
Angular Router: path: "fracasformview"
*/