import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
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
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                checkOutTransactionState,
            ],
        }),
        OutByEmployeeModule,
        OutToCustomerModule,
        OutToSupplierModule,
        OutToTransferModule,
    ],
    declarations: [CheckOutTransactionComponent]
})

export class CheckOutTransactionModule {  }