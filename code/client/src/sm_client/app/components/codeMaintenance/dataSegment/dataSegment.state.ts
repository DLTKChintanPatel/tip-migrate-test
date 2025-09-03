// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DataSegment } from './dataSegment.component';

export const dataSegmentRoute: Route = {
  path: 'datasegment',
  component: DataSegment;
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.datasegment"
UI-Router: url: "/datasegment"
UI-Router: abstract: true
Angular Router: path: "datasegment" with children array
*/