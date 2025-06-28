import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxTextBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { woOpStepRelState } from "./workInstructionSpecificInstructions.state";
import { WorkInstructionSpecificInstructionsComponent } from "./workInstructionSpecificInstructions.component"
import { PartNumberFindFormModule } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { RouteCodeFindFormModule  } from "../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { WorkInstructionSpecificInstructionDataModule } from "./workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData.module";
import { WorkInstructionSpecificInstructionsListModule } from "./workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttachmentBarModule,
        GridModule,
        DxTextBoxModule,
        PartNumberFindFormModule,
        WorkOrderFindFormModule,
        RouteCodeFindFormModule,
        TipAttributeDirectivesModule,
        WorkInstructionSpecificInstructionDataModule,
        WorkInstructionSpecificInstructionsListModule,
        UIRouterModule.forChild({
            states: [
                woOpStepRelState
              ]
        })

    ],
    declarations: [
        WorkInstructionSpecificInstructionsComponent
    ],
})
class WorkInstructionSpecificInstructionsModule {};

export { WorkInstructionSpecificInstructionsModule };