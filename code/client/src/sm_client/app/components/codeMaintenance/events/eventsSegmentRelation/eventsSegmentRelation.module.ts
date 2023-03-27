import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {eventsSegmentRelationState} from "./eventsSegmentRelation.state";
import {EventsSegmentRelationComponent} from "./eventsSegmentRelation.component";
import {CommonModule} from "@angular/common";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                eventsSegmentRelationState
            ]
        }),
        GridModule,
    ],
    declarations: [EventsSegmentRelationComponent]
})
class EventsSegmentRelationModule {
}

export {EventsSegmentRelationModule};