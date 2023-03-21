import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { EventsQueryModule } from './eventsQuery/eventsQuery.module';
import { EventsListModule } from './eventsList/eventsList.module';
import { EventsFormViewModule } from './eventsFormView/eventsFormView.module';
import { EventsComponent }  from './events.component';
import { eventsState } from './events.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import {EventsSegmentRelationModule} from "./eventsSegmentRelation/eventsSegmentRelation.module";
import {EventsPartNumberRelationModule} from "./eventsPartNumberRelation/eventsPartNumberRelation.module";
import {EventsUiConfigModule} from "./eventsUiConfig/eventsUiConfig.module";
@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                eventsState
            ]
        }),
        EventsQueryModule,
        EventsListModule,
        EventsFormViewModule,
        EventsSegmentRelationModule,
        EventsPartNumberRelationModule,
        EventsUiConfigModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
    ],
    declarations: [ EventsComponent ],
    entryComponents: []
})
class EventsModule { }

export { EventsModule };
