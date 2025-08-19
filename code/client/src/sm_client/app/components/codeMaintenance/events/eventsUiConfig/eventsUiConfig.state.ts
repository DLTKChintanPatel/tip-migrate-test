// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { EventsUiConfigComponent } from "src/sm_client/app/components/codeMaintenance/events/eventsUiConfig/eventsUiConfig.component";

export const eventsUiConfigRoute: Route = {
  path: 'eventsuiconfig',
  component: EventsUiConfigComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.events.eventsuiconfig"
UI-Router: url: "/eventsuiconfig"
Angular Router: path: "eventsuiconfig"
*/