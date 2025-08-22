import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { WorkInstructionSpecificInstructionsComponent } from "./workInstructionSpecificInstructions.component"
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { RouteCodeFindFormModule  } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";
import { WorkInstructionSpecificInstructionDataModule } from "./workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData.module";
import { WorkInstructionSpecificInstructionsListModule } from "./workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        WorkInstructionSpecificInstructionsComponent
    ],
})
class WorkInstructionSpecificInstructionsModule {};

export { WorkInstructionSpecificInstructionsModule };