import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ConsumableInventoryFindFormModule } from "src/sm_client/app/components/common/findFormAngular/consumableInventoryFindForm/consumableInventoryFindForm.module";
import { StockRoomFindFormModule } from "src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { ToolTypeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { ReorderPoint }  from './reorderPoint.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipDownloadFileModule,
        ToolTypeFindFormModule,
        StockRoomFindFormModule,
        ConsumableInventoryFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
        // MIGRATION: ReorderPoint removed - now standalone component
    ],
})
class ReorderPointModule { }

export { ReorderPointModule };
