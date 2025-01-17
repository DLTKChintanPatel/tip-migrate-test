import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { CheckOutTransactionComponent } from "./checkOutTransaction.component";
import { checkOutTransactionState } from "./checkOutTransaction.state";
import { OutByEmployeeModule } from "./outByEmployee/outByEmployee.module";
import { OutToCustomerModule } from "./outToCustomer/outToCustomer.module";
import { OutToSupplierModule } from "./outToSupplier/outToSupplier.module";
import { OutToTransferModule } from "./outToTransfer/outToTransfer.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                checkOutTransactionState,
            ],
        }),
        LoginIdFindFormModule,
        AssetNumberFindFormModule,
        OutByEmployeeModule,
        OutToCustomerModule,
        OutToSupplierModule,
        OutToTransferModule,
    ],
    declarations: [CheckOutTransactionComponent]
})

export class CheckOutTransactionModule {  }