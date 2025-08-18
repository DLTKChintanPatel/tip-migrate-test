// MIGRATION: UI-Router state temporarily disabled during Angular Router migration
// This state will be converted to Angular Router route configuration

// Original UI-Router state:
/*

import {Ng2StateDeclaration} from "@uirouter/angular";
import { NonTraceableResult } from "./nonTraceableResult.component";

export const NonTraceableResultState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.receivinginspection.nontraceableresult",
    url: "/nontraceableresult",
    component: NonTraceableResult,
    params: {
        "ncsn": null,
        "ncNumber": null,
        "ncStatus": null,
        "isHistoryModalOpen": false,
        "reload": false,
    }
};
*/

// TODO: Convert to Angular Router route in centralized routing configuration
