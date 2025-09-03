// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { EventsComponent } from './events.component';

export const eventsRoute: Route = {
  path: 'events',
  component: EventsComponent;
  children: array // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.events"
UI-Router: url: "/events"
UI-Router: abstract: true
Angular Router: path: "events" with children array
*/