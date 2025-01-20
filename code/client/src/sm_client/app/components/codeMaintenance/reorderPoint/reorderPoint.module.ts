import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { ConsumableInventoryFindFormModule } from "../../common/findFormAngular/consumableInventoryFindForm/consumableInventoryFindForm.module";
import { StockRoomFindFormModule } from "../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { ToolTypeFindFormModule } from "../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { ReorderPoint }  from './reorderPoint.component';
import { reorderPointState } from './reorderPoint.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipDownloadFileModule,
    ToolTypeFindFormModule,
    StockRoomFindFormModule,
    ConsumableInventoryFindFormModule,
    UIRouterModule.forChild({
      states: [
        reorderPointState
      ]
    })
  ],
  declarations: [ ReorderPoint ],
  
})
class ReorderPointModule { }

export { ReorderPointModule };
