import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { WorkCenterFindFormModule } from "../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { WorkOrderOperationStepsFindFormModule } from "../../../common/findFormAngular/workOrderOperationStepsFindForm/workOrderOperationStepsFindForm.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { NcWorkFlowHoldStatusPromptModule } from "../../../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { TestInspectionNcCreateModule } from "../testInspectNcCreate/testInspectNcCreate.module";
import { TestInspectCreateComponent } from "./testInspectCreate.component";
import { testInspectCreateState } from "./testInspectCreate.state";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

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
        NcWorkFlowHoldStatusPromptModule,
        DxHtmlEditorModule,
        TipInfoDrilldownModule,
        TestInspectionNcCreateModule,
        TipAttributeDirectivesModule,
        TipQaUiModule,
        DxCheckBoxModule,
        UIRouterModule.forChild({
          states: [
            testInspectCreateState
          ]
        }),
    ],
    declarations: [
        TestInspectCreateComponent
    ],
    exports: [
    ]
})
export class TestInspectCreateModule {}