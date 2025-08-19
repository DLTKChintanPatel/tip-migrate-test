// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DataSegmentQuery } from './dataSegmentQuery.component';

export const dataSegmentQueryRoute: Route = {
  path: 'datasegmentquery',
  component: DataSegmentQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.datasegment.datasegmentquery"
UI-Router: url: "/datasegmentquery"
Angular Router: path: "datasegmentquery"
*/