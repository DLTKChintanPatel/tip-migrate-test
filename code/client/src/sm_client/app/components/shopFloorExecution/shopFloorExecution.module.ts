import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { ShopFloorExecutionComponent } from "./shopFloorExecution.component";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipSfeClockModule } from "src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxHtmlEditorModule, DxCheckBoxModule, DxTextBoxModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { OperationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { InventoryItemNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.module";
import { ItemMasterControlFindFormModule } from "src/sm_client/app/components/common/findFormAngular/itemMasterControlForm/itemMasterControlForm.module";
import { MaterialExpirationWarningMessagesModule } from "src/sm_client/app/components/common/materialExpirationWarningMessages/materialExpirationWarningMessages.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { TipRiTraceSelectModule } from "src/sm_client/app/components/common/tipRiTraceSelect/tipRiTraceSelect.module";
import { NcUworkUflowUholdUstatusUpromptModule } from "../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { SfeListModule } from "./sfeList/sfeList.module";
import { SfeOperationsModule } from "./sfeOperations/sfeOperations.module";
import { AngularSplitModule } from "angular-split";
import { SfeNonconformanceModule } from "./sfeNonconformance/sfeNonconformance.module";
import { SfeTestInspectModule } from "./sfeTestInspect/sfeTestInspect.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { SfeInstructionsModule } from "./sfeInstructions/sfeInstructions.module";
import { TipSfeIncompleteOperationModule } from "src/sm_client/app/components/common/tipSfeIncompleteOperation/tipSfeIncompleteOperation.module";
import { SfeOrderStatusModule } from "./sfeOrderStatus/sfeOrderStatus.module";
import { SfeTraceableElementTransactionsModule } from "./sfeTransactions/sfeTraceableElementTransactions.module";
import { SpecInstComponentModule } from "../tipCommonComponents/specInstComponent/specInstComponent.module";
import { SfeIpInspectModule } from "./sfeIPInspect/sfeIpInspect.module";
import { SfeTraceableConfigurationModule } from "./sfeTraceableConfiguration/sfeTraceableConfiguration.module";
import { TipZoomZoomImageModule } from "src/sm_client/app/components/common/tipZoomZoomImage/tipZoomZoomImage.module";
import { TipSfeMultiOpClockModule } from "src/sm_client/app/components/common/tipSfeMultiOpClock/tipSfeMultiOpClock.module";
import { WorkCenterFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { ProjectFindFormModule } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        BrowserModule,
        TipDownloadFileModule,
        TipSfeClockModule,
        GridModule,
        DxHtmlEditorModule,
        ReassigneeFindFormModule,
        TipAttachmentBarModule,
        PartNumberFindFormModule,
        WorkOrderFindFormModule,
        OperationFindFormModule,
        TipInfoDrilldownModule,
        TipZoomMemoFormModule,
        ItemMasterControlFindFormModule,
        InventoryItemNumberFindFormModule,
        MaterialExpirationWarningMessagesModule,
        AssetNumberFindFormModule,
        TipRiTraceSelectModule,
        NcUworkUflowUholdUstatusUpromptModule,
        DxCheckBoxModule,
        TipDateFieldModule,
        SfeListModule,
        SfeOperationsModule,
        AngularSplitModule,
        SfeNonconformanceModule,
        SfeTestInspectModule,
        TipQaUiModule,
        SfeInstructionsModule,
        TipSfeIncompleteOperationModule,
        SfeOrderStatusModule,
        SfeTraceableElementTransactionsModule,
        SpecInstComponentModule,
        SfeIpInspectModule,
        SfeTraceableConfigurationModule,
        TipZoomZoomImageModule,
        TipSfeMultiOpClockModule,
        WorkCenterFindFormModule,
        ProjectFindFormModule,
        TipAttributeDirectivesModule,
        DxTextBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        ShopFloorExecutionComponent
    ],
})

export class ShopFloorExecutionModule {}
