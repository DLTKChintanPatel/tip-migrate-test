// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { CmVoidList } from './cmVoidList.component';

export const cmVoidListRoute: Route = {
  path: 'cmvoidlist',
  component: CmVoidList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.cmvoid.cmvoidlist"
UI-Router: url: "/cmvoidlist"
Angular Router: path: "cmvoidlist"
*/