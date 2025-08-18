import {NgModule} from "@angular/core";
import { RouterModule } from "@angular/router";
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import {GridModule} from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {eventsPartNumberRelationState} from "./eventsPartNumberRelation.state";
import {EventsPartNumberRelationComponent} from "./eventsPartNumberRelation.component";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {PartNumberFindFormModule} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,TipAttributeDirectivesModule,
        PartNumberFindFormModule,
    ],
    declarations: [EventsPartNumberRelationComponent]
})
class EventsPartNumberRelationModule {
}

export {EventsPartNumberRelationModule};