import {Ng2StateDeclaration} from "@uirouter/angular";
import {EventsListComponent} from './eventsList.component';

export const eventsListState: Ng2StateDeclaration = {
    name: "app.codemaintenance.events.eventslist",
    url: "/eventslist",
    component: EventsListComponent
};