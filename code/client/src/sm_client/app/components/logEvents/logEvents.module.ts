import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { LogEvents } from "./logEvents.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { logEventsState } from ...;
import {LogEventsViewEventModule} from "./logEventsViewEvent/logEventsViewEvent.module";
import {GridModule} from "../tipBasicComponents/grid/grid.module";
import {FormsModule} from "@angular/forms";
import {LogEventsListModule} from "./logEventsList/logEventsList.module";
import {LogEventsQueryModule} from "./logEventsQuery/logEventsQuery.module";
import {LogEventsLogEventModule} from "./logEventsLogEvent/logEventsLogEvent.module";
import {TipAttributeDirectivesModule} from "../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        LogEventsViewEventModule,
        GridModule,
        LogEventsListModule,
        LogEventsQueryModule,
        LogEventsLogEventModule,
        TipAttributeDirectivesModule,
    ],

    declarations: [ LogEvents ],
    
})

class LogEventsModule{ }
