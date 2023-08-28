import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { WorkInstructionStepRelationComponent } from "./workInstructionStepRelation.component";
import { WorkInstructionStepRelationState } from "./workInstructionStepRelation.state";
import { WorkInstructionStepSpecificInstructionsModule } from "./workInstructionStepSpecificInstructions/workInstructionStepSpecificInstructions.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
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
        UIRouterModule.forChild({
            states: [
                WorkInstructionStepRelationState
              ]
        })

    ],
    declarations: [
        WorkInstructionStepRelationComponent
    ],
})
class WorkInstructionStepRelationModule {};

export { WorkInstructionStepRelationModule };