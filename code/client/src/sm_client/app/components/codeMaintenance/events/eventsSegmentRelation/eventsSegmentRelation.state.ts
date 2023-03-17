import {Ng2StateDeclaration} from "@uirouter/angular";
import {EventsSegmentRelation} from "./eventsSegmentRelation.component";

export const eventsSegmentRelationState: Ng2StateDeclaration = {
    name: "app.codemaintenance.events.eventssegmentrelation",
    url: "/eventssegmentrelation",
    component: EventsSegmentRelation
};