import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceListModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { LogEventsLogEvent } from "./logEventsLogEvent.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { logEventsLogEventState } from ...;
import {GridModule} from "../../tipBasicComponents/grid/grid.module";

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        TipInfoDrilldownModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
    ],
    exports: [
        LogEventsLogEvent
    ],
    declarations: [LogEventsLogEvent]
})

class LogEventsLogEventModule { }
