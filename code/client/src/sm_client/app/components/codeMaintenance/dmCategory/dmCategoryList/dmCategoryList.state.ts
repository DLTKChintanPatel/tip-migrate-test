// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmCategoryList } from './dmCategoryList.component';

export const dmCategoryListRoute: Route = {
  path: 'dmcategorylist',
  component: DmCategoryList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmcategory.dmcategorylist"
UI-Router: url: "/dmcategorylist"
Angular Router: path: "dmcategorylist"
*/