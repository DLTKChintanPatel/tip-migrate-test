import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {UIRouterModule} from "@uirouter/angular";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
import {eventsPartNumberRelationState} from "./eventsPartNumberRelation.state";
import {EventsPartNumberRelationComponent} from "./eventsPartNumberRelation.component";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {PartNumberFindFormModule} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                eventsPartNumberRelationState
            ]
        }),
        GridModule,
        TipAttributeDirectivesModule,
        PartNumberFindFormModule,
    ],
    declarations: [EventsPartNumberRelationComponent]
})
class EventsPartNumberRelationModule {
}

export {EventsPartNumberRelationModule};