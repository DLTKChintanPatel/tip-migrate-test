// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmCategory } from './dmCategory.component';

export const dmCategoryRoute: Route = {
  path: 'dmcategory',
  component: DmCategory,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmcategory"
UI-Router: url: "/dmcategory"
UI-Router: abstract: true
Angular Router: path: "dmcategory" with children array
*/