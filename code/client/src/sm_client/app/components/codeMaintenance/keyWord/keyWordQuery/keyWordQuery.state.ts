// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { KeyWordQuery } from './keyWordQuery.component';

export const keyWordQueryRoute: Route = {
  path: 'keywordquery',
  component: KeyWordQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.keyword.keywordquery"
UI-Router: url: "/keywordquery"
Angular Router: path: "keywordquery"
*/