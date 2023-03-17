import {Ng2StateDeclaration} from "@uirouter/angular";
import {EventsQuery} from './eventsQuery.component';

export const eventsQueryState: Ng2StateDeclaration = {
    name: "app.codemaintenance.events.eventsquery",
    url: "/eventsquery",
    component: EventsQuery
};