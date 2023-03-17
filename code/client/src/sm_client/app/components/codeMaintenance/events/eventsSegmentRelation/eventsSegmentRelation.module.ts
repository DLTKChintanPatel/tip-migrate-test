import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {UIRouterModule} from "@uirouter/angular";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {eventsSegmentRelationState} from "./eventsSegmentRelation.state";
import {EventsSegmentRelation} from "./eventsSegmentRelation.component";

@NgModule({
    imports: [
        FormsModule,
        UIRouterModule.forChild({
            states: [
                eventsSegmentRelationState
            ]
        }),
        GridModule,
    ],
    declarations: [EventsSegmentRelation]
})
class EventsSegmentRelationModule {
}

export {EventsSegmentRelationModule};