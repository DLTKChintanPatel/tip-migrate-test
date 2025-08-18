import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular/ui/check-box";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { StockRoomFindFormModule } from "../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.module";
import { ToolTypeFindFormModule } from "../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.module";
import { GtInactiveTools }  from './gtInactiveTools.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { gtInactiveToolsState } from ...;

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    ToolTypeFindFormModule,
    StockRoomFindFormModule,
    TipDateFieldModule,
    TipDownloadFileModule,
    TipAttributeDirectivesModule,
    DxCheckBoxModule,    
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ GtInactiveTools ],
  
})
class GtInactiveToolsModule { }

export { GtInactiveToolsModule };
