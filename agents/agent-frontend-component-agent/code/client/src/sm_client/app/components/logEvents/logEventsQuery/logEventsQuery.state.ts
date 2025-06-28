'use strict';

import { Ng2StateDeclaration } from "@uirouter/angular";
import { LogEventsQuery } from "./logEventsQuery.component";

export const logEventsQueryState: Ng2StateDeclaration = {
    name: "app.logevents.logeventsquery",
    url: "/logeventsquery",
    component: LogEventsQuery
}