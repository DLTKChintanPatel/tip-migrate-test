// // LINT_TAG 86BC92EAAFCE5FC32FE79D48C40748DF438B7AD49429541B3ADD6A7295A69F8E
'use strict';
import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxTextBoxModule } from "devextreme-angular";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { AssetFamilyFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { TipOperationUpdateFormModule } from "src/sm_client/app/components/common/tipOperationUpdateForm/tipOperationUpdateForm.module";
import { FindFormModule } from "src/sm_client/app/components/common/findFormAngular/genericFindForm/findForm.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { SpecInstWithDataSegmentsModule } from "../../../tipCommonComponents/specInstWithDataSegments/specInstWithDataSegments.module";
import { DxHtmlEditorModule } from 'devextreme-angular';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        //child modules
        TipAttachmentBarModule,
        FindFormModule,
        DataSegmentFindFormModule,
        AssetNumberFindFormModule,
        AssetFamilyFindFormModule,
        TipOperationUpdateFormModule,
        DxTextBoxModule,
        TipQaUiModule,
        SpecInstWithDataSegmentsModule,
        DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./specificInstructionDetails.component').then(m => m., )
  }
]),
        SpecificInstructionDetailsComponent
    ],
})

class SpecificInstructionDetailsModule { }

export { SpecificInstructionDetailsModule };

