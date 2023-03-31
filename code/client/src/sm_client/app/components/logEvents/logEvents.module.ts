import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { LogEvents } from "./logEvents.component";
import { logEventsState } from "./logEvents.state";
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
        UIRouterModule.forChild({
            states: [
                logEventsState
            ]
        }),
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
    entryComponents: []
})

class LogEventsModule{ }
export { LogEventsModule }