// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { MDCategoryCode } from './mdCategoryCode.component';

export const mdCategoryCodeRoute: Route = {
  path: 'mdcategorycode',
  component: MDCategoryCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.mdcategorycode"
UI-Router: url: "/mdcategorycode"
UI-Router: abstract: true
Angular Router: path: "mdcategorycode" with children array
*/