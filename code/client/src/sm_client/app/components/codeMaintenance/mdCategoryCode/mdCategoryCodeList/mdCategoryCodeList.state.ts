// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { MDCategoryCodeList } from './mdCategoryCodeList.component';

export const mdCategoryCodeListRoute: Route = {
  path: 'mdcategorycodelist',
  component: MDCategoryCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.mdcategorycode.mdcategorycodelist"
UI-Router: url: "/mdcategorycodelist"
Angular Router: path: "mdcategorycodelist"
*/