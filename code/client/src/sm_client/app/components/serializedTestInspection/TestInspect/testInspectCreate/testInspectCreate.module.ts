import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkCenterFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { WorkOrderOperationStepsFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderOperationStepsFindForm/workOrderOperationStepsFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { NcUworkUflowUholdUstatusUpromptModule } from "../../../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { TestInspectNcCreateModule } from "../testInspectNcCreate/testInspectNcCreate.module";
import { TestInspectCreateComponent } from "./testInspectCreate.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        BrowserModule,
        GridModule,
        WorkOrderFindFormModule,
        TipAttachmentBarModule,
        TipDownloadFileModule,
        AssetNumberFindFormModule,
        OperationFindFormModule,
        PartNumberFindFormModule,
        WorkCenterFindFormModule,
        WorkOrderOperationStepsFindFormModule,
        NcUworkUflowUholdUstatusUpromptModule,
        DxHtmlEditorModule,
        TipInfoDrilldownModule,
        TestInspectNcCreateModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        TestInspectCreateComponent
    ],
    exports: [],
})
class TestInspectCreateModule { }

export { TestInspectCreateModule };
