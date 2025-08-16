import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { WorkCenterFindFormModule } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { TipDateFieldModule } from "../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetStatusFindFormModule } from "../../common/findFormAngular/assetStatusFindForm/assetStatusFindForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ProcedureCodeFindFormModule } from "../../common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.module";
import { StockRoomFindFormModule } from "../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { StockRoomLocFindFormModule } from "../../common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.module";
import { ToolTypeFindFormModule } from "../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { GtCalibrationSchedule }  from './gtCalibrationSchedule.component';
import { gtCalibrationScheduleState } from './gtCalibrationSchedule.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    SupplierFindFormModule,
    LocationFindFormModule,
    WorkCenterFindFormModule,
    ToolTypeFindFormModule,
    StockRoomFindFormModule,
    StockRoomLocFindFormModule,
    AssetNumberFindFormModule,
    LoginIdFindFormModule,
    TipDateFieldModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,    
    AssetStatusFindFormModule,
    ProcedureCodeFindFormModule,
    UIRouterModule.forChild({
      states: [
        gtCalibrationScheduleState
      ]
    })
  ],
  declarations: [ GtCalibrationSchedule ],
  
})
class GtCalibrationScheduleModule { }

export { GtCalibrationScheduleModule };
