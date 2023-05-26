// // LINT_TAG 86BC92EAAFCE5FC32FE79D48C40748DF438B7AD49429541B3ADD6A7295A69F8E
'use strict';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { SpecificInstructionDetailsComponent } from "./specificInstructionDetails.component";
import { specificInstructionDetailsState } from "./specificInstructionDetails.state";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxTextBoxModule } from "devextreme-angular";
import { DataSegmentFindFormModule } from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { AssetFamilyFindFormModule } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { TipOperationUpdateFormModule } from "../../../common/tipOperationUpdateForm/tipOperationUpdateForm.module";
import { FindFormModule } from "../../../common/findFormAngular/genericFindForm/findForm.module";
import { NgxSummernoteModule } from 'ngx-summernote';
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { SpecInstTestComponentModule } from "../specInstTestComponent/specInstTestComponent.module";
import { SpecInstWithDataSegmentsModule } from "../../../tipCommonComponents/specInstWithDataSegments/specInstWithDataSegments.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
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
      NgxSummernoteModule,
      SpecInstTestComponentModule,
      SpecInstWithDataSegmentsModule,
      UIRouterModule.forChild({
        states: [
            specificInstructionDetailsState
        ]
      }),
    ],
    declarations: [SpecificInstructionDetailsComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
  })

class SpecificInstructionDetailsModule { }

export { SpecificInstructionDetailsModule };

