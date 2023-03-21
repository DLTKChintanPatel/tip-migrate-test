import {Ng2StateDeclaration} from "@uirouter/angular";
import {EventsQueryComponent} from './eventsQuery.component';

export const eventsQueryState: Ng2StateDeclaration = {
    name: "app.codemaintenance.events.eventsquery",
    url: "/eventsquery",
    component: EventsQueryComponent
};