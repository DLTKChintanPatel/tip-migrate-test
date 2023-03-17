// LINT_TAG F6E29AA09E4DB5091DC82A4274CC4B2174571D2B306B0582438443667458FAF2
'use strict';

import { Ng2StateDeclaration } from "@uirouter/angular";
import { LogEventsQuery } from "./logEventsQuery.component";


export const logEventsQueryState: Ng2StateDeclaration = {
    name: "app.logevents.logeventsquery",
    url: "/logeventsquery",
    component: LogEventsQuery
}