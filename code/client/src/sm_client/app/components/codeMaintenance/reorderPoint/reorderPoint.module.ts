import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { ConsumableInventoryFindFormModule } from "../../common/findFormAngular/consumableInventoryFindForm/consumableInventoryFindForm.module";
import { StockRoomFindFormModule } from "../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { ToolTypeFindFormModule } from "../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { ReorderPoint }  from './reorderPoint.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { reorderPointState } from ...;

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
  ],
  declarations: [ ReorderPoint ],
  
})
class ReorderPointModule { }

export { ReorderPointModule };
