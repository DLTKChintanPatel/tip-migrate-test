// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { EventsQueryComponent } from './eventsQuery.component';

export const eventsQueryRoute: Route = {
  path: 'eventsquery',
  component: EventsQueryComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.events.eventsquery"
UI-Router: url: "/eventsquery"
Angular Router: path: "eventsquery"
*/