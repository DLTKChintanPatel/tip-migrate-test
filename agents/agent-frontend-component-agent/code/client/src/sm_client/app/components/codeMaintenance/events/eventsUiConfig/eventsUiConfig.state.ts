import {Ng2StateDeclaration} from "@uirouter/angular";
import {LogEventsViewEventComponent} from "../../../logEvents/logEventsViewEvent/logEventsViewEvent.components";

export const eventsUiConfigState: Ng2StateDeclaration = {
    name: "app.codemaintenance.events.eventsuiconfig",
    url: "/eventsuiconfig",
    component: LogEventsViewEventComponent,
};