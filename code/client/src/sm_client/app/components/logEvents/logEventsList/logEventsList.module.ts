import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceListModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { LogEventsList } from "./logEventsList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { logEventsListState } from ...;
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        TipInfoDrilldownModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CommonModule,
    ],
    declarations: [LogEventsList]
  })
  class LogEventsListModule { }

