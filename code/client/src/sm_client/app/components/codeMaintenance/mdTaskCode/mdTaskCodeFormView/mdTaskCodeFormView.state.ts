// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { MdTaskCodeFormView } from './mdTaskCodeFormView.component';

export const mdTaskCodeFormViewRoute: Route = {
  path: 'mdtaskcodeformview',
  component: MdTaskCodeFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.mdtaskcode.mdtaskcodeformview"
UI-Router: url: "/mdtaskcodeformview"
Angular Router: path: "mdtaskcodeformview"
*/