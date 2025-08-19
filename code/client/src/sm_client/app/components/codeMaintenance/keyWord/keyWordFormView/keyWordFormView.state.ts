// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { KeyWordFormView } from './keyWordFormView.component';

export const keyWordFormViewRoute: Route = {
  path: 'keywordformview',
  component: KeyWordFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.keyword.keywordformview"
UI-Router: url: "/keywordformview"
Angular Router: path: "keywordformview"
*/