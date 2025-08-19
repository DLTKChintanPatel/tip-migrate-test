// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { EndUsePartModel } from './endUsePartModel.component';

export const endUsePartModelRoute: Route = {
  path: 'endusepartmodel',
  component: EndUsePartModel,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.endusepartmodel"
UI-Router: url: "/endusepartmodel"
UI-Router: abstract: true
Angular Router: path: "endusepartmodel" with children array
*/