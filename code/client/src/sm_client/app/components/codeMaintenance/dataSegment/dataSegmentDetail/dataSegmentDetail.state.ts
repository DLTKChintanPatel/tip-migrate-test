// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DataSegmentDetail } from './dataSegmentDetail.component';

export const dataSegmentDetailRoute: Route = {
  path: 'datasegmentdetail',
  component: DataSegmentDetail
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.datasegment.datasegmentdetail"
UI-Router: url: "/datasegmentdetail"
Angular Router: path: "datasegmentdetail"
*/