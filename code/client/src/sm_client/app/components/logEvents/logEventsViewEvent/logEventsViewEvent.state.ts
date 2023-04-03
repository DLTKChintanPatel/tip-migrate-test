// LINT_TAG 6FE611E3E31EAC2B9AC508B58D3307EC3B3536CC835515FB97AFA0BA4CAED001
'use strict';

import { Ng2StateDeclaration } from "@uirouter/angular";
import { LogEventsViewEventComponent } from "./logEventsViewEvent.components";

export const logEventsViewEventState: Ng2StateDeclaration = {
    name: "app.logevents.logeventsviewevent",
    url: "/logeventsviewevent",
    component: LogEventsViewEventComponent
}
