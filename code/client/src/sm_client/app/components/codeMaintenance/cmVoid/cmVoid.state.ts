// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CmVoid } from './cmVoid.component';

export const cmVoidRoute: Route = {
  path: 'cmvoid',
  component: CmVoid;
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.cmvoid"
UI-Router: url: "/cmvoid"
UI-Router: abstract: true
Angular Router: path: "cmvoid" with children array
*/