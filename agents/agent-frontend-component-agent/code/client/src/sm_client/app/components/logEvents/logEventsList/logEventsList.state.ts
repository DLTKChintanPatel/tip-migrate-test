'use strict';

import { Ng2StateDeclaration } from "@uirouter/angular";
import { LogEventsList } from "./logEventsList.component";

export const logEventsListState: Ng2StateDeclaration = {
    name: "app.logevents.logeventslist",
    url: "/logeventslist",
    component: LogEventsList
}

