import {Ng2StateDeclaration} from "@uirouter/angular";
import {EventsSegmentRelationComponent} from "./eventsSegmentRelation.component";

export const eventsSegmentRelationState: Ng2StateDeclaration = {
    name: "app.codemaintenance.events.eventssegmentrelation",
    url: "/eventssegmentrelation",
    component: EventsSegmentRelationComponent
};