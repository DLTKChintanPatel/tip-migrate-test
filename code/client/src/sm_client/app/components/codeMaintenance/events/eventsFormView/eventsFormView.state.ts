// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { EventsFormViewComponent } from './eventsFormView.component';

export const eventsFormViewRoute: Route = {
  path: 'eventsformview',
  component: EventsFormViewComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.events.eventsformview"
UI-Router: url: "/eventsformview"
Angular Router: path: "eventsformview"
*/