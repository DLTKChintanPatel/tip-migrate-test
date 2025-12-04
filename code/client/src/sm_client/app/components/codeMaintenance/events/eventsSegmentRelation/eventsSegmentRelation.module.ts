import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: UI-Router state disabled during Angular Router migration
//
// MIGRATION: State import disabled
// import {eventsSegmentRelationState} from [state file];
import { CommonModule } from '@angular/common';

// MIGRATION: EventsSegmentRelationComponent is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        RouterModule,
        GridModule
        // MIGRATION: EventsSegmentRelationComponent is now standalone and loaded via routes
        // EventsSegmentRelationComponent removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ]
})
class EventsSegmentRelationModule {
}

export {EventsSegmentRelationModule};