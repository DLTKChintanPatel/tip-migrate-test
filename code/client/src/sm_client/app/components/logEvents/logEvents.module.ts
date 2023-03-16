import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { LogEvents } from "./logEvents.component";
import { logEventsState } from "./logEvents.state";

@NgModule({
    imports:[
        CommonModule, 
        UIRouterModule.forChild({
            states:[
                logEventsState
            ]
        }),
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
    ],
    
    declarations: [ LogEvents ],
    entryComponents: []
})

class LogEventsModule{ }
export { LogEventsModule }