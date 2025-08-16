import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ContractFindFormModule } from "../../../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { StockRoomFindFormModule } from "../../../../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipTreeListModule } from "../../../../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { CheckInTransactionFromCustomerComponent } from "./fromCustomer.component";
import { checkInTransactionFromCustomerState } from "./fromCustomer.state";

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        TipTreeListModule,
        FormsModule,
		TipTrimSpaceModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                checkInTransactionFromCustomerState
            ],
        }),
        CustomerFindFormModule,
        ContractFindFormModule,
        StockRoomFindFormModule,
    ],
    declarations: [CheckInTransactionFromCustomerComponent]
})

export class CheckInTransactionFromCustomerModule {  }