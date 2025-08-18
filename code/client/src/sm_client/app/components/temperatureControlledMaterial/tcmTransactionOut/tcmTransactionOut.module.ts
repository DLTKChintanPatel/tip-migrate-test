import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { tcmTransactionOutState } from ...;
import { TcmTransactionOutComponent } from "./tcmTransactionOut.component";
import { FormsModule } from "@angular/forms";
import { InventoryItemNumberFindFormModule } from "../../common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { MaterialExpirationWarningMessagesModule } from "../../common/materialExpirationWarningMessages/materialExpirationWarningMessages.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TransactionInAndOutWarningModule } from "../../common/transactionInAndOutWarning/transactionInAndOutWarning.module";

@NgModule({
    imports:[
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        WorkOrderFindFormModule,
        InventoryItemNumberFindFormModule,
        MaterialExpirationWarningMessagesModule,
        TransactionInAndOutWarningModule,
    ],
    declarations: [TcmTransactionOutComponent],
    
})
class TcmTransactionOutModule{};
export {TcmTransactionOutModule};