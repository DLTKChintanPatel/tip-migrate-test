// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtTypeComments } from './gtTypeComments.component';

export const gtTypeCommentsRoute: Route = {
  path: 'gttypecomments',
  component: GtTypeComments
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.gttype.gttypecomments"
UI-Router: url: "/gttypecomments"
Angular Router: path: "gttypecomments"
*/