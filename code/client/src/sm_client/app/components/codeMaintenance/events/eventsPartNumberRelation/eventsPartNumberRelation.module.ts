import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {eventsPartNumberRelationState} from [state file];
import {EventsPartNumberRelationComponent} from "./eventsPartNumberRelation.component";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import {PartNumberFindFormModule} from '../../../../components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule, TipAttributeDirectivesModule,
        PartNumberFindFormModule,
        EventsPartNumberRelationComponent
    ],
})
class EventsPartNumberRelationModule {
}

export {EventsPartNumberRelationModule};