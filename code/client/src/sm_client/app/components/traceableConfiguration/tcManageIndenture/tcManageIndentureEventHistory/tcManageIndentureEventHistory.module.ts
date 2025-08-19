import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { tcManageIndentureEventHistoryState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ TcManageIndentureEventHistoryComponent ],
    
})
export class TcManageIndentureEventHistoryModule {}