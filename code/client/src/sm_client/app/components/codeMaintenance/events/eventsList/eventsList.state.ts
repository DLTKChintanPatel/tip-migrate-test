// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { EventsListComponent } from './eventsList.component';

export const eventsListRoute: Route = {
  path: 'eventslist',
  component: EventsListComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.events.eventslist"
UI-Router: url: "/eventslist"
Angular Router: path: "eventslist"
*/