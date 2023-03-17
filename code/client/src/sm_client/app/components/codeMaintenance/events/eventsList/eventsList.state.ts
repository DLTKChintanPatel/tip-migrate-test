import {Ng2StateDeclaration} from "@uirouter/angular";
import {EventsList} from './eventsList.component';

export const eventsListState: Ng2StateDeclaration = {
    name: "app.codemaintenance.events.eventslist",
    url: "/eventslist",
    component: EventsList
};