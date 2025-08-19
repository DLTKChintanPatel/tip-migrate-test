// // LINT_TAG 86BC92EAAFCE5FC32FE79D48C40748DF438B7AD49429541B3ADD6A7295A69F8E
'use strict';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { SpecificInstructionDetailsComponent } from "./specificInstructionDetails.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { specificInstructionDetailsState } from ...;
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxTextBoxModule } from "devextreme-angular";
import { DataSegmentFindFormModule } from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { AssetFamilyFindFormModule } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { TipOperationUpdateFormModule } from "../../../common/tipOperationUpdateForm/tipOperationUpdateForm.module";
import { FindFormModule } from "../../../common/findFormAngular/genericFindForm/findForm.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { SpecInstWithDataSegmentsModule } from "../../../tipCommonComponents/specInstWithDataSegments/specInstWithDataSegments.module";
import { EditorModule } from '@tinymce/tinymce-angular';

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
      EditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [
      SpecificInstructionDetailsComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
  })

class SpecificInstructionDetailsModule { }

export { SpecificInstructionDetailsModule };

