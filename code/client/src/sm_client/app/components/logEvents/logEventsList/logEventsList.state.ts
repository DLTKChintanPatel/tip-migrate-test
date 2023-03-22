// LINT_TAG 99C0FE5CD2C01A0B13CB37DA34761138536C2011C6AF3D09C355E45536CDA81C
'use strict';

import { Ng2StateDeclaration } from "@uirouter/angular";
import { LogEventsList } from "./logEventsList.component";


export const logEventsListState: Ng2StateDeclaration = {
    name: "app.logevents.logeventslist",
    url: "/logeventslist",
    component: LogEventsList
}

