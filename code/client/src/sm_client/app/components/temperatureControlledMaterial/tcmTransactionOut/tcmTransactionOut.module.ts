import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tcmTransactionOutState } from "./tcmTransactionOut.state";
import { TcmTransactionOutComponent } from "./tcmTransactionOut.component";
import { FormsModule } from "@angular/forms";
import { InventoryItemNumberFindFormModule } from "../../common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { MaterialExpirationWarningMessagesModule } from "../../common/materialExpirationWarningMessages/materialExpirationWarningMessages.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TransactionInAndOutWarningModule } from "../../common/transactionInAndOutWarning/transactionInAndOutWarning.module";

@NgModule({
    imports:[
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        TipAttachmentBarModule,
        TipInfoDrilldownModule,
        TipDownloadFileModule,
        UIRouterModule.forChild({
            states: [
                tcmTransactionOutState
            ]
        }),
        WorkOrderFindFormModule,
        InventoryItemNumberFindFormModule,
        MaterialExpirationWarningMessagesModule,
        TransactionInAndOutWarningModule,
    ],
    declarations: [TcmTransactionOutComponent],
    
})
class TcmTransactionOutModule{};
export {TcmTransactionOutModule};