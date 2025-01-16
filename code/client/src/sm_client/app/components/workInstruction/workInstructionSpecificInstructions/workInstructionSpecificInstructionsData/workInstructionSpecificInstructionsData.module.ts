import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { workInstructionSpecificInstructionDataState } from "./workInstructionSpecificInstructionsData.state";
import { WorkInstructionSpecificInstructionsDataComponent } from "./workInstructionSpecificInstructionsData.component";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DataSegmentFindFormModule } from '../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module';
import { AssetFamilyFindFormModule } from '../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module';
import { AssetNumberFindFormModule } from '../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { TipOperationUpdateFormModule } from "../../../common/tipOperationUpdateForm/tipOperationUpdateForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { DxTextBoxModule } from "devextreme-angular";
import { EditorModule } from '@tinymce/tinymce-angular';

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
        UIRouterModule.forChild({
            states: [
                workInstructionSpecificInstructionDataState
              ]
        })

    ],
    declarations: [
        WorkInstructionSpecificInstructionsDataComponent
    ],
})
class WorkInstructionSpecificInstructionDataModule {};

export { WorkInstructionSpecificInstructionDataModule };