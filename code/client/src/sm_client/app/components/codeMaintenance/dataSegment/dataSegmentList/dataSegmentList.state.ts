// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DataSegmentList } from './dataSegmentList.component';

export const dataSegmentListRoute: Route = {
  path: 'datasegmentlist',
  component: DataSegmentList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.datasegment.datasegmentlist"
UI-Router: url: "/datasegmentlist"
Angular Router: path: "datasegmentlist"
*/