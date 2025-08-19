// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { KeyWordList } from './keyWordList.component';

export const keyWordListRoute: Route = {
  path: 'keywordlist',
  component: KeyWordList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.keyword.keywordlist"
UI-Router: url: "/keywordlist"
Angular Router: path: "keywordlist"
*/