import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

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
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import {PartNumberFindFormModule} from '../../../../components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module';

// MIGRATION: EventsPartNumberRelationComponent is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        RouterModule,
        GridModule,
        TipAttributeDirectivesModule,
        PartNumberFindFormModule
        // MIGRATION: EventsPartNumberRelationComponent is now standalone and loaded via routes
        // EventsPartNumberRelationComponent removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ]
})
class EventsPartNumberRelationModule {
}

export {EventsPartNumberRelationModule};