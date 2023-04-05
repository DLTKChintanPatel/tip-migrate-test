import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {tcManageIndentureViewEventState} from "./tcManageIndentureViewEvent.state";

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
    entryComponents: []
})

class TcManageIndentureViewEventModule{ }
export { TcManageIndentureViewEventModule }