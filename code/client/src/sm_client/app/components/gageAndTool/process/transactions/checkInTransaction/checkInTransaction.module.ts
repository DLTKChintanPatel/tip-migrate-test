import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { CheckInTransactionByEmployeeModule } from "./byEmployee/byEmployee.module";
import { CheckInTransactionComponent } from "./checkInTransaction.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { checkInTransactionState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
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

