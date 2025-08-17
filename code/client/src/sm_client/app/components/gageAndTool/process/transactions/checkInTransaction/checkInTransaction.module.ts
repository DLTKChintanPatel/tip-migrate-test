import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AssetNumberFindFormModule } from "../../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { LoginIdFindFormModule } from "../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { CheckInTransactionByEmployeeModule } from "./byEmployee/byEmployee.module";
import { CheckInTransactionComponent } from "./checkInTransaction.component";
import { checkInTransactionState } from "./checkInTransaction.state";
import { CheckInTransactionFromCustomerModule } from "./fromCustomer/fromCustomer.module";
import { CheckInTransactionFromSupplierModule } from "./fromSupplier/fromSupplier.module";
import { CheckInTransactionTransferInModule } from "./transferIn/transferIn.module";
import { MaintenanceDetailsModule } from "../../../common/maintenanceDetails-angular/maintenanceDetails.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        GridModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                checkInTransactionState
            ],
        }),
        LoginIdFindFormModule,
        AssetNumberFindFormModule,
        MaintenanceDetailsModule,
        CheckInTransactionByEmployeeModule,
        CheckInTransactionFromCustomerModule,
        CheckInTransactionFromSupplierModule,
        CheckInTransactionTransferInModule,
    ],
    declarations: [CheckInTransactionComponent]
})

export class CheckInTransactionModule {  }