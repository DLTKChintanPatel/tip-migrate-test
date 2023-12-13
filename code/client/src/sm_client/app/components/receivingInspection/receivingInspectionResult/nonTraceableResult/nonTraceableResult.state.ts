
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
