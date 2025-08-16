import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { ProjectFindFormModule } from "../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { WorkCenterFindFormModule } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { TipDateFieldModule } from "../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { AssetCategoryFindFormModule } from "../../common/findFormAngular/assetCategoryFindForm/assetCategoryFindForm.module";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetStatusFindFormModule } from "../../common/findFormAngular/assetStatusFindForm/assetStatusFindForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { StockRoomFindFormModule } from "../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { StockRoomLocFindFormModule } from "../../common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.module";
import { ToolTypeFindFormModule } from "../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { WorkOrderFindFormModule } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { GtCalibrationHistory }  from './gtCalibrationHistory.component';
import { gtCalibrationHistoryState } from './gtCalibrationHistory.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    SupplierFindFormModule,
    LocationFindFormModule,
    FactoryFindFormModule,
    ProjectFindFormModule,
    WorkCenterFindFormModule,
    ToolTypeFindFormModule,
    StockRoomFindFormModule,
    StockRoomLocFindFormModule,
    AssetNumberFindFormModule,
    WorkOrderFindFormModule,
    LoginIdFindFormModule,
    TipDateFieldModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,    
    AssetStatusFindFormModule,
    AssetCategoryFindFormModule,
    UIRouterModule.forChild({
      states: [
        gtCalibrationHistoryState
      ]
    })
  ],
  declarations: [ GtCalibrationHistory ],
  
})
class GtCalibrationHistoryModule { }

export { GtCalibrationHistoryModule };
