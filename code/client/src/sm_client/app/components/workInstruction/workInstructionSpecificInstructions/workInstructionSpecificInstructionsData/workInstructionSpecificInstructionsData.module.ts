import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { WorkInstructionSpecificInstructionsDataComponent } from "./workInstructionSpecificInstructionsData.component";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DataSegmentFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module';
import { AssetFamilyFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module';
import { AssetNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { TipOperationUpdateFormModule } from "src/sm_client/app/components/common/tipOperationUpdateForm/tipOperationUpdateForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxTextBoxModule } from "devextreme-angular";
import { EditorModule } from "@tinymce/tinymce-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        DxCheckBoxModule,
        TipAttachmentBarModule,
        DataSegmentFindFormModule,
        AssetFamilyFindFormModule,
        AssetNumberFindFormModule,
        TipOperationUpdateFormModule,
        GridModule,
        DxTextBoxModule,
        EditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        WorkInstructionSpecificInstructionsDataComponent
    ],
})
class WorkInstructionSpecificInstructionDataModule {};

export { WorkInstructionSpecificInstructionDataModule };