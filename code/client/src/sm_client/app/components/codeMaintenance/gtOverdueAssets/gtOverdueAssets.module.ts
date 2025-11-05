import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { StockRoomFindFormModule } from "src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { StockRoomLocFindFormModule } from "src/sm_client/app/components/common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.module";
import { ToolTypeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { GtOverdueAssets }  from './gtOverdueAssets.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        SupplierFindFormModule,
        LocationFindFormModule,
        ToolTypeFindFormModule,
        StockRoomFindFormModule,
        StockRoomLocFindFormModule,
        LoginIdFindFormModule,
        TipDateFieldModule,
        TipDownloadFileModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
        // GtOverdueAssets removed - component is now standalone
    ],
})
class GtOverdueAssetsModule { }

export { GtOverdueAssetsModule };
