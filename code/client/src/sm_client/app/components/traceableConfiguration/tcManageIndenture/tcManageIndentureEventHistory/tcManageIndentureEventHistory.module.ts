import {NgModule} from "@angular/core";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {tcManageIndentureEventHistoryState} from "./tcManageIndentureEventHistory.state";
import {TcManageIndentureEventHistoryComponent} from "./tcManageIndentureEventHistory.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureEventHistoryState
            ]
        }),
    ],

    declarations: [ TcManageIndentureEventHistoryComponent ],
    entryComponents: []
})

class TcManageIndentureEventHistoryModule{ }
export { TcManageIndentureEventHistoryModule }