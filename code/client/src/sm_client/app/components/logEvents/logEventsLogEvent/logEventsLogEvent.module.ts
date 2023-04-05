import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceListModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { LogEventsLogEvent } from "./logEventsLogEvent.component";
import { logEventsLogEventState } from "./logEventsLogEvent.state";
import {GridModule} from "../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        TipInfoDrilldownModule,
        UIRouterModule.forChild({
            states: [
                logEventsLogEventState
            ]
        }),
        GridModule,
    ],
    exports: [
        LogEventsLogEvent
    ],
    declarations: [LogEventsLogEvent]
})

class LogEventsLogEventModule { }
export { LogEventsLogEventModule }