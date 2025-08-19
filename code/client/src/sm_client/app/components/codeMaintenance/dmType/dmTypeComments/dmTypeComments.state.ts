// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmTypeComments } from './dmTypeComments.component';

export const dmTypeCommentsRoute: Route = {
  path: 'dmtypecomments',
  component: DmTypeComments
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmtype.dmtypecomments"
UI-Router: url: "/dmtypecomments"
Angular Router: path: "dmtypecomments"
*/