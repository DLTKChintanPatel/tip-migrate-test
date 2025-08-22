import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { WorkInstructionStepRelationComponent } from "./workInstructionStepRelation.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { WorkInstructionStepSpecificInstructionsModule } from "./workInstructionStepSpecificInstructions/workInstructionStepSpecificInstructions.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { AngularSplitModule } from "angular-split";
import { WorkInstructionStepSpecificCriteriaModule } from "./workInstructionStepSpecificCriteria/workInstructionStepSpecificInstructions.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        WorkInstructionStepSpecificInstructionsModule,
        WorkInstructionStepSpecificCriteriaModule,
        GridModule,
        AngularSplitModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        WorkInstructionStepRelationComponent
    ],
})
class WorkInstructionStepRelationModule {};

export { WorkInstructionStepRelationModule };