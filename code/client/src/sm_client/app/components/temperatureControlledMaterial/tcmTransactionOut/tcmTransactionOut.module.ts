import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TcmTransactionOutComponent } from "./tcmTransactionOut.component";
import { FormsModule } from "@angular/forms";
import { InventoryItemNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.module";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { MaterialExpirationWarningMessagesModule } from "src/sm_client/app/components/common/materialExpirationWarningMessages/materialExpirationWarningMessages.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TransactionInAndOutWarningModule } from "src/sm_client/app/components/common/transactionInAndOutWarning/transactionInAndOutWarning.module";

@NgModule({
    imports: [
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
        TcmTransactionOutComponent
    ],
})
class TcmTransactionOutModule{};
export {TcmTransactionOutModule};