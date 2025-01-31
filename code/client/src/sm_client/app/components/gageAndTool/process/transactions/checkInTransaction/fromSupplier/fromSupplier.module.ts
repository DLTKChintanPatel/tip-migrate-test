import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { StockRoomFindFormModule } from "src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipTreeListModule } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { CheckInTransactionFromSupplierComponent } from "./fromSupplier.component";
import { checkInTransactionFromSupplierState } from "./fromSupplier.state";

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
                checkInTransactionFromSupplierState,
            ],
        }),
        StockRoomFindFormModule,
    ],
    declarations: [CheckInTransactionFromSupplierComponent],
})

export class CheckInTransactionFromSupplierModule {  }