// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { KeyWord } from './keyWord.component';

export const keyWordRoute: Route = {
  path: 'keyword',
  component: KeyWord;
  children: array // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.keyword"
UI-Router: url: "/keyword"
UI-Router: abstract: true
Angular Router: path: "keyword" with children array
*/