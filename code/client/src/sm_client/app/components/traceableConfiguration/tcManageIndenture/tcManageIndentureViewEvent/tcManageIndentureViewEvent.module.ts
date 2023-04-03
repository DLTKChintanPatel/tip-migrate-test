import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {tcManageIndentureViewEventState} from "./tcManageIndentureViewEvent.state";
import {LogEventsViewEventComponent} from "../../../logEvents/logEventsViewEvent/logEventsViewEvent.components";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureViewEventState
            ]
        }),
    ],

    declarations: [ LogEventsViewEventComponent ],
    entryComponents: []
})

class TcManageIndentureViewEventModule{ }
export { TcManageIndentureViewEventModule }