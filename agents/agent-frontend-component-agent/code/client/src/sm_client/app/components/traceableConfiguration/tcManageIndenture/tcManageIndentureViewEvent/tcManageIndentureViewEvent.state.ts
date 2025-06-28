import {Ng2StateDeclaration} from "@uirouter/angular";
import {LogEventsViewEventComponent} from "../../../logEvents/logEventsViewEvent/logEventsViewEvent.components";

export const tcManageIndentureViewEventState: Ng2StateDeclaration = {
    name: "app.traceableconfiguration.tcmanageindenture.tcmanageindentureviewevent",
    url: "/tcmanageindentureviewevent",
    component: LogEventsViewEventComponent
}