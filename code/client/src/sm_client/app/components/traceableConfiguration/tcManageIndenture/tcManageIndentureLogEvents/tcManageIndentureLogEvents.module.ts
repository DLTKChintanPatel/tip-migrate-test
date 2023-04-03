import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {LogEventsViewEventComponent} from "../../../logEvents/logEventsViewEvent/logEventsViewEvent.components";
import {tcManageIndentureLogEventsState} from "./tcManageIndentureLogEvents.state";
import {LogEventsLogEvent} from "../../../logEvents/logEventsLogEvent/logEventsLogEvent.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureLogEventsState
            ]
        }),
    ],

    declarations: [ LogEventsLogEvent ],
    entryComponents: []
})

class TcManageIndentureLogEventsModule{ }
export { TcManageIndentureLogEventsModule }