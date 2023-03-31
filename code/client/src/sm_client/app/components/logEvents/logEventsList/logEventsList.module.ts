import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceListModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { LogEventsList } from "./logEventsList.component";
import { logEventsListState } from "./logEventsList.state";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        TipInfoDrilldownModule,
        UIRouterModule.forChild({
            states: [
                logEventsListState
            ]
        }),
        CommonModule,
    ],
    declarations: [LogEventsList]
  })
  class LogEventsListModule { }

  export { LogEventsListModule };