import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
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
import { DragDropModule } from '@angular/cdk/drag-drop';
import { DeviceApprovalModule } from "../../../traceableConfiguration/deviceApproval/deviceApproval.module";
import { sfeTcDetailState } from "./sfeTcDetail.state";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
    DragDropModule,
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
        UIRouterModule.forChild({
          states: [
            sfeTcDetailState
          ]
        }),
    ],
})
export class SfeTcDetailModule {}