import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ContractFindFormModule } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module";
import { StockRoomFindFormModule } from "src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipTreeListModule } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { CheckInTransactionFromCustomerComponent } from "./fromCustomer.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { checkInTransactionFromCustomerState } from ...;

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        TipTreeListModule,
        FormsModule,
		TipTrimSpaceModule,
        TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CustomerFindFormModule,
        ContractFindFormModule,
        StockRoomFindFormModule,
    ],
    declarations: [CheckInTransactionFromCustomerComponent]
})

