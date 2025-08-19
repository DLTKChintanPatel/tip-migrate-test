// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmCategoryQuery } from './dmCategoryQuery.component';

export const dmCategoryQueryRoute: Route = {
  path: 'dmcategoryquery',
  component: DmCategoryQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmcategory.dmcategoryquery"
UI-Router: url: "/dmcategoryquery"
Angular Router: path: "dmcategoryquery"
*/