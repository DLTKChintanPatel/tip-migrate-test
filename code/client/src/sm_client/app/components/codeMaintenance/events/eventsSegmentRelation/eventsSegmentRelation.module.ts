import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {eventsSegmentRelationState} from [state file];
import {EventsSegmentRelationComponent} from "./eventsSegmentRelation.component";
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule,
        EventsSegmentRelationComponent
    ],
})
class EventsSegmentRelationModule {
}

export {EventsSegmentRelationModule};