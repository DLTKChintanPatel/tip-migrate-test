import {Ng2StateDeclaration} from "@uirouter/angular";
import {EventsComponent} from './events.component';

export const eventsState: Ng2StateDeclaration = {
    name: "app.codemaintenance.events",
    url: "/events",
    component: EventsComponent,
    abstract: true
};