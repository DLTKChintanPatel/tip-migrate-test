import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {eventsSegmentRelationState} from "./eventsSegmentRelation.state";
import {EventsSegmentRelationComponent} from "./eventsSegmentRelation.component";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,],
    declarations: [EventsSegmentRelationComponent]
})
class EventsSegmentRelationModule {
}

export {EventsSegmentRelationModule};