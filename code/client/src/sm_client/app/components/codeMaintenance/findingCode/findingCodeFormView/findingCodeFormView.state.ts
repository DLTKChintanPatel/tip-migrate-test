// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FindingCodeFormView } from './findingCodeFormView.component';

export const findingCodeFormViewRoute: Route = {
  path: 'findingcodeformview',
  component: FindingCodeFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.findingcode.findingcodeformview"
UI-Router: url: "/findingcodeformview"
Angular Router: path: "findingcodeformview"
*/