// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { EventLocation } from './eventLocation.component';

export const eventLocationRoute: Route = {
  path: 'eventlocation',
  component: EventLocation,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.eventlocation"
UI-Router: url: "/eventlocation"
UI-Router: abstract: true
Angular Router: path: "eventlocation" with children array
*/