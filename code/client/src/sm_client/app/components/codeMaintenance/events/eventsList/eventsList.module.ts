import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { eventsListState } from './eventsList.state';
import { EventsList } from './eventsList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        UIRouterModule.forChild({
            states: [
                eventsListState
            ]
        }),
    ],
    declarations: [EventsList]
})
class EventsListModule { }

export { EventsListModule };
