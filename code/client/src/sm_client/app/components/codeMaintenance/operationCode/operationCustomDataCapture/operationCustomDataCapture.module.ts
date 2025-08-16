// LINT_TAG 16F46420EC78D756FFC424B1E93C5185CABCFA676EA3EAA8B241054D8E675B2C
'use strict';
import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular"; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { OperationCustomDataCaptureComponent } from "./operationCustomDataCapture.component";
import { operationCustomDataCaptureState } from "./operationCustomDataCapture.state";
import { DataSegmentFindFormModule } from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetFamilyFindFormModule } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipOperationUpdateFormModule } from "../../../common/tipOperationUpdateForm/tipOperationUpdateForm.module";
import {DxTextBoxModule} from "devextreme-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        GridModule,
        TipQaUiModule,
        DataSegmentFindFormModule,
        AssetNumberFindFormModule,
        AssetFamilyFindFormModule,
        TipUiSortableModule,
    DragDropModule,
        TipOperationUpdateFormModule,
        UIRouterModule.forChild({
            states: [
                operationCustomDataCaptureState
            ]
        }),
        DxTextBoxModule,
    ],
    declarations: [OperationCustomDataCaptureComponent]
  })

class OperationCustomDataCaptureModule { }

export { OperationCustomDataCaptureModule };