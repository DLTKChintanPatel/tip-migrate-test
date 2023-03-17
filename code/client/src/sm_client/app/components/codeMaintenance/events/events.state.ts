import {Ng2StateDeclaration} from "@uirouter/angular";
import {Events} from './events.component';

export const eventsState: Ng2StateDeclaration = {
    name: "app.codemaintenance.events",
    url: "/events",
    component: Events,
    abstract: true
};