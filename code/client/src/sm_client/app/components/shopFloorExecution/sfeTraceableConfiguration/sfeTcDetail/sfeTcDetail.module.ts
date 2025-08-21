import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { DxHtmlEditorModule } from "devextreme-angular";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { DataSegmentFindFormModule } from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { InventoryItemNumberFindFormModule } from "../../../common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.module";
import { OperationFindFormModule } from "../../../common/findFormAngular/operationFindForm/operationFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ReceiverFindFormModule } from "../../../common/findFormAngular/receiverFindForm/receiverFindForm.module";
import { SerialAssignFindFormModule } from "../../../common/findFormAngular/serialAssignFindForm/serialAssignFindForm.module";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { TipZoomMemoFormModule } from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipUidFormModule } from "../../../common/uidForm/tipUidForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipDownloadFileModule } from "../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DeviceApprovalModule } from "../../../traceableConfiguration/deviceApproval/deviceApproval.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
        TipQaUiModule,
        TipUidFormModule,
        WorkOrderFindFormModule,
        OperationFindFormModule,
        SerialAssignFindFormModule,
        ReceiverFindFormModule,
        InventoryItemNumberFindFormModule,
        AssetNumberFindFormModule,
        DataSegmentFindFormModule,
        PartNumberFindFormModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
        DeviceApprovalModule,
        TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ]
})
export class SfeTcDetailModule {}
