import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AssetCriticalityFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetCriticalityFindForm/assetCriticalityFindForm.module";
import { StockRoomFindFormModule } from "src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipPivotGridModule } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { TipTreeListModule } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { CheckInTransactionByEmployeeComponent } from "./byEmployee.component";
import { checkInTransactionByEmployeeState } from "./byEmployee.state";

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        TipTreeListModule,
        FormsModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                checkInTransactionByEmployeeState
            ],
        }),
        AssetCriticalityFindFormModule,
        StockRoomFindFormModule,
    ],
    declarations: [CheckInTransactionByEmployeeComponent]
})

export class CheckInTransactionByEmployeeModule {  }