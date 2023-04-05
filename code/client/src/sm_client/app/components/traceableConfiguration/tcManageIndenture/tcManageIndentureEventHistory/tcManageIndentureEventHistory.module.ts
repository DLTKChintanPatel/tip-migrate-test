import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { tcManageIndentureEventHistoryState } from "./tcManageIndentureEventHistory.state";
import { TcManageIndentureEventHistoryComponent } from "./tcManageIndentureEventHistory.component";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { LogEventsLogEventModule } from "../../../logEvents/logEventsLogEvent/logEventsLogEvent.module";
import { LogEventsViewEventModule } from "../../../logEvents/logEventsViewEvent/logEventsViewEvent.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        LogEventsLogEventModule,
        LogEventsViewEventModule,
        UIRouterModule.forChild({
            states: [
                tcManageIndentureEventHistoryState
            ]
        }),
    ],
    declarations: [ TcManageIndentureEventHistoryComponent ],
    entryComponents: []
})
export class TcManageIndentureEventHistoryModule {}