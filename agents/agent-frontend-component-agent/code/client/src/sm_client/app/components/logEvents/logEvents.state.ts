// LINT_TAG 34829C19A258474B9F6C245D115FC2D2B70A1E999EDAAAEE75EB6AD3B90BC1F4
'use strict';

import { Ng2StateDeclaration } from "@uirouter/angular";
import { LogEvents } from "./logEvents.component";


export const logEventsState: Ng2StateDeclaration = {
    name: "app.logevents",
    url: "/logevents",
    component: LogEvents,
    abstract: true
}
