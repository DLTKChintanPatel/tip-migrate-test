import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { WorkCenterFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { AssetCategoryFindFormModule } from "../../common/findFormAngular/assetCategoryFindForm/assetCategoryFindForm.module";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetStatusFindFormModule } from "../../common/findFormAngular/assetStatusFindForm/assetStatusFindForm.module";
import { StockRoomFindFormModule } from "../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { StockRoomLocFindFormModule } from "../../common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.module";
import { ToolTypeFindFormModule } from "../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { GtPmHistory }  from './gtPmHistory.component';
import { gtPmHistoryState } from './gtPmHistory.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    LocationFindFormModule,
    WorkCenterFindFormModule,
    ToolTypeFindFormModule,
    StockRoomFindFormModule,
    StockRoomLocFindFormModule,
    AssetNumberFindFormModule,
    TipDateFieldModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,    
    AssetStatusFindFormModule,
    AssetCategoryFindFormModule,
    UIRouterModule.forChild({
      states: [
        gtPmHistoryState
      ]
    })
  ],
  declarations: [ GtPmHistory ],
  
})
class GtPmHistoryModule { }

export { GtPmHistoryModule };
