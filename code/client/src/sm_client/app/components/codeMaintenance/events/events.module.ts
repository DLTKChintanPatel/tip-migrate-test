import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { EventsQueryModule } from './eventsQuery/eventsQuery.module';
import { EventsListModule } from './eventsList/eventsList.module';
import { EventsFormViewModule } from './eventsFormView/eventsFormView.module';
import { EventsComponent }  from './events.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import {EventsSegmentRelationModule} from "./eventsSegmentRelation/eventsSegmentRelation.module";
import {EventsPartNumberRelationModule} from "./eventsPartNumberRelation/eventsPartNumberRelation.module";
import {EventsUiConfigModule} from './eventsUiConfig/eventsUiConfig.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        EventsQueryModule, EventsListModule,
        EventsFormViewModule,
        EventsSegmentRelationModule,
        EventsPartNumberRelationModule,
        EventsUiConfigModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        EventsComponent
    ],
})
class EventsModule { }

export { EventsModule };
