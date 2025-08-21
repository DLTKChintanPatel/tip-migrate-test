import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { AssetCategoryFindFormModule } from "../../common/findFormAngular/assetCategoryFindForm/assetCategoryFindForm.module";
import { AssetNumberFindFormModule } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetStatusFindFormModule } from "../../common/findFormAngular/assetStatusFindForm/assetStatusFindForm.module";
import { LocationFindFormModule } from "../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { ProcedureCodeFindFormModule } from "../../common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.module";
import { StockRoomFindFormModule } from "../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { StockRoomLocFindFormModule } from "../../common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.module";
import { ToolTypeFindFormModule } from "../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { WorkCenterFindFormModule } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { TipDateFieldModule } from "../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { GtPMSchedule }  from './gtPMSchedule.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        BrowserModule,
        TipDateFieldModule,
        TipDownloadFileModule,
        TipAttributeDirectivesModule,
        LocationFindFormModule,
        ToolTypeFindFormModule,
        StockRoomFindFormModule,
        WorkCenterFindFormModule,
        ProcedureCodeFindFormModule,
        AssetStatusFindFormModule,
        StockRoomLocFindFormModule,
        AssetCategoryFindFormModule,
        AssetNumberFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        GtPMSchedule
    ],
})
class GtPMScheduleModule { }

export { GtPMScheduleModule };
