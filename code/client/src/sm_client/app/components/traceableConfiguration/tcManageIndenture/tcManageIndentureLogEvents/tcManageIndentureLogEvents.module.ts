import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {tcManageIndentureLogEventsState} from "./tcManageIndentureLogEvents.state";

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
    entryComponents: []
})

class TcManageIndentureLogEventsModule{ }
export { TcManageIndentureLogEventsModule }