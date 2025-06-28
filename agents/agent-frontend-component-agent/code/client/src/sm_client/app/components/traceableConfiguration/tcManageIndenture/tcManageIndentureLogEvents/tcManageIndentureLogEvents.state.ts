import {Ng2StateDeclaration} from "@uirouter/angular";
import {LogEventsLogEvent} from "../../../logEvents/logEventsLogEvent/logEventsLogEvent.component";

export const tcManageIndentureLogEventsState: Ng2StateDeclaration = {
    name: "app.traceableconfiguration.tcmanageindenture.tcmanageindenturelogevents",
    url: "/tcmanageindenturelogevents",
    component: LogEventsLogEvent
}