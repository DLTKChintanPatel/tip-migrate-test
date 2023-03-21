import {Ng2StateDeclaration} from "@uirouter/angular";
import {EventsFormViewComponent} from './eventsFormView.component';

export const eventsFormViewState: Ng2StateDeclaration = {
    name: "app.codemaintenance.events.eventsformview",
    url: "/eventsformview",
    component: EventsFormViewComponent
};