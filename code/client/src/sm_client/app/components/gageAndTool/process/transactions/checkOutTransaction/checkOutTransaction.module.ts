import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CheckOutTransactionComponent } from "./checkOutTransaction.component";
import { checkOutTransactionState } from "./checkOutTransaction.state";
import { OutByEmployeeModule } from "./outByEmployee/outByEmployee.module";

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
    ],
    declarations: [CheckOutTransactionComponent]
})

export class CheckOutTransactionModule {  }