// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmCategoryFormView } from './dmCategoryFormView.component';

export const dmCategoryFormViewRoute: Route = {
  path: 'dmcategoryformview',
  component: DmCategoryFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmcategory.dmcategoryformview"
UI-Router: url: "/dmcategoryformview"
Angular Router: path: "dmcategoryformview"
*/