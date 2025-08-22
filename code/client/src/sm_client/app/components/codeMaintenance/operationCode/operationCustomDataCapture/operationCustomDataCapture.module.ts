// LINT_TAG 16F46420EC78D756FFC424B1E93C5185CABCFA676EA3EAA8B241054D8E675B2C
'use strict';
import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router"; 
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { OperationCustomDataCaptureComponent } from "./operationCustomDataCapture.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetFamilyFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipOperationUpdateFormModule } from "src/sm_client/app/components/common/tipOperationUpdateForm/tipOperationUpdateForm.module";
import {DxTextBoxModule} from 'devextreme-angular';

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
        TipOperationUpdateFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DxTextBoxModule,
        OperationCustomDataCaptureComponent
    ],
})

class OperationCustomDataCaptureModule { }

export { OperationCustomDataCaptureModule };