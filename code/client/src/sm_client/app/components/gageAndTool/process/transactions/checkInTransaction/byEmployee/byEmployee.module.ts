import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { AssetCriticalityFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetCriticalityFindForm/assetCriticalityFindForm.module";
import { StockRoomFindFormModule } from "src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipTreeListModule } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { CheckInTransactionByEmployeeComponent } from "./byEmployee.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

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
        AssetCriticalityFindFormModule,
        StockRoomFindFormModule,
        CheckInTransactionByEmployeeComponent
    ],
})
export class ByEmployeeModule {}

