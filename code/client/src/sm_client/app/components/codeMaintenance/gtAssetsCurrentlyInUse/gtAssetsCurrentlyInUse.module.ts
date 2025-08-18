import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { FactoryFindFormModule } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { StockRoomFindFormModule } from "../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { StockRoomLocFindFormModule } from "../../common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ToolTypeFindFormModule } from "../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { WorkCenterFindFormModule } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { TipDateFieldModule } from "../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { GtAssetsCurrentlyInUse } from "./gtAssetsCurrentlyInUse.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { gtAssetsCurrentlyInUseState } from ...;

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    TipDateFieldModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
    AssetNumberFindFormModule,
    StockRoomLocFindFormModule,
    LoginIdFindFormModule,
    FactoryFindFormModule,
    WorkCenterFindFormModule,
    SupplierFindFormModule,
    LocationFindFormModule,
    ToolTypeFindFormModule,
    StockRoomFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ GtAssetsCurrentlyInUse ],
  
})
class GtAssetsCurrentlyInUseModule { }

export { GtAssetsCurrentlyInUseModule };
