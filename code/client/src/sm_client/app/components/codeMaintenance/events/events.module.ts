import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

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

// MIGRATION: EventsComponent is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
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
        GenericCodeMaintenanceTabsModule
        // MIGRATION: EventsComponent is now standalone and loaded via routes
        // EventsComponent removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ]
})
class EventsModule { }

export { EventsModule };
