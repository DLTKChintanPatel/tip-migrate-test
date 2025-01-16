import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { tcmTransactionInState } from "./tcmTransactionIn.state";
import { CommonModule } from "@angular/common";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { TcmTransactionInComponent } from "./tcmTransactionIn.component";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { InventoryItemNumberFindFormModule } from "../../common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.module";
import { TransactionInAndOutWarningModule } from "../../common/transactionInAndOutWarning/transactionInAndOutWarning.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
            states: [tcmTransactionInState]
        }),
        AssetNumberFindFormModule,
        WorkOrderFindFormModule,
        InventoryItemNumberFindFormModule,
        TransactionInAndOutWarningModule,
        TipInfoDrilldownModule,
        TipDownloadFileModule,
        TipAttributeDirectivesModule
    ],
    declarations: [TcmTransactionInComponent]
})
export class TcmTransactionInModule{};